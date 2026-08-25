const SECTION_ALIASES = {
  summary: [
    'summary',
    'professional summary',
    'profile',
    'professional profile',
    'objective',
    'career objective',
    'about',
    'about me',
  ],

  skills: [
    'skills',
    'technical skills',
    'technical competencies',
    'core competencies',
    'key skills',
    'skills and tools',
    'skills & tools',
    'areas of expertise',
  ],

  experience: [
    'experience',
    'work experience',
    'professional experience',
    'employment history',
    'work history',
    'career history',
    'professional history',
  ],

  education: [
    'education',
    'education and training',
    'education & training',
    'academic background',
    'academic qualifications',
    'academic history',
    'qualifications',
  ],

  projects: [
    'projects',
    'personal projects',
    'academic projects',
    'key projects',
    'project experience',
  ],

  certifications: [
    'certifications',
    'certificates',
    'licenses',
    'licenses and certifications',
    'licenses & certifications',
    'certifications and licenses',
    'professional certifications',
  ],

  references: [
    'references',
    'professional references',
    'referees',
  ],
};

const ALL_SECTION_NAMES = Object.values(SECTION_ALIASES).flat();

const EMAIL_REGEX =
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;

const PHONE_REGEX =
  /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)?\d{3,4}[\s.-]?\d{3,4}(?:[\s.-]?\d{2,4})?/;

const YEAR_REGEX = /\b(?:19|20)\d{2}\b/;

const DATE_RANGE_REGEX =
  /\b((?:19|20)\d{2})\s*(?:[-–—]|to)\s*((?:19|20)\d{2}|present|current)\b/i;


/* =========================================================
   PUBLIC FUNCTION
========================================================= */

export async function parseResumeFile(file) {
  if (!file) {
    throw new Error('No resume file selected.');
  }

  const extension = file.name
    .split('.')
    .pop()
    ?.toLowerCase();

  if (!['pdf', 'docx'].includes(extension)) {
    throw new Error(
      'Unsupported file type. Please upload a PDF or DOCX file.'
    );
  }

  let rawText = '';

  try {
    if (extension === 'pdf') {
      rawText = await extractTextFromPdf(file);
    } else {
      rawText = await extractTextFromDocx(file);
    }
  } catch (error) {
    console.error('Resume extraction failed:', error);

    throw new Error(
      `We couldn't read this ${extension.toUpperCase()} file. ` +
      'It may be corrupted, scanned as an image, or password-protected.'
    );
  }

  const cleanedText = cleanText(rawText);

  if (!cleanedText || cleanedText.length < 30) {
    throw new Error(
      'Unable to extract enough text from this resume. ' +
      'Please upload a text-based PDF or DOCX file.'
    );
  }

  const parsed = parseStructuredResume(cleanedText);

  return {
    text: cleanedText,
    parsed,
  };
}


/* =========================================================
   PDF EXTRACTION
========================================================= */

async function extractTextFromPdf(file) {
  const pdfjsLib = await import('pdfjs-dist');

  const workerModule = await import(
    'pdfjs-dist/build/pdf.worker.min.mjs?url'
  );

  pdfjsLib.GlobalWorkerOptions.workerSrc =
    workerModule.default;

  const buffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: buffer,
  }).promise;

  const pages = [];

  for (
    let pageNumber = 1;
    pageNumber <= pdf.numPages;
    pageNumber++
  ) {
    const page = await pdf.getPage(pageNumber);

    const content = await page.getTextContent();

    const items = content.items
      .filter(
        (item) =>
          typeof item.str === 'string' &&
          item.str.trim()
      )
      .map((item) => {
        const transform = item.transform || [];

        return {
          text: item.str.trim(),
          x: Number(transform[4]) || 0,
          y: Number(transform[5]) || 0,
          width: Number(item.width) || 0,
          height: Math.abs(
            Number(transform[3]) || 0
          ),
        };
      });

    /*
     * Build visual lines.
     *
     * We group text using both Y position and
     * approximate text height.
     */
    const lines = groupPdfItemsIntoLines(items);

    /*
     * Detect likely columns.
     *
     * We do not blindly assume every PDF is two-column.
     * We only use column ordering when the page strongly
     * suggests multiple vertical text regions.
     */
    const orderedLines = orderPdfLines(lines);

    pages.push(orderedLines.join('\n'));
  }

  /*
   * IMPORTANT:
   * Never truncate this text.
   *
   * The complete extracted text is later sent to the
   * AI analysis service.
   */
  return pages.join('\n\n');
}


/* =========================================================
   PDF LINE GROUPING
========================================================= */

function groupPdfItemsIntoLines(items) {
  const lines = [];

  /*
   * Sort top-to-bottom first.
   */
  const sorted = [...items].sort((a, b) => {
    if (Math.abs(a.y - b.y) > 3) {
      return b.y - a.y;
    }

    return a.x - b.x;
  });

  for (const item of sorted) {
    let target = null;

    /*
     * Find an existing line whose vertical position
     * is close enough.
     */
    for (const line of lines) {
      const tolerance =
        Math.max(
          3,
          item.height * 0.5,
          line.averageHeight * 0.5
        );

      if (
        Math.abs(line.y - item.y) <= tolerance
      ) {
        target = line;
        break;
      }
    }

    if (!target) {
      target = {
        y: item.y,
        averageHeight: item.height || 10,
        items: [],
      };

      lines.push(target);
    }

    target.items.push(item);

    target.averageHeight =
      target.items.reduce(
        (sum, current) =>
          sum + (current.height || 10),
        0
      ) / target.items.length;
  }

  /*
   * Sort each line from left to right.
   */
  for (const line of lines) {
    line.items.sort((a, b) => a.x - b.x);
  }

  /*
   * Top to bottom.
   */
  lines.sort((a, b) => b.y - a.y);

  return lines;
}


/* =========================================================
   PDF COLUMN ORDERING
========================================================= */

function orderPdfLines(lines) {
  if (lines.length < 5) {
    return lines.map(lineToText);
  }

  const xPositions = lines.map((line) => {
    const first = line.items[0];

    return first ? first.x : 0;
  });

  const minX = Math.min(...xPositions);
  const maxX = Math.max(...xPositions);

  /*
   * If all content is relatively close together,
   * treat it as a normal single-column document.
   */
  if (maxX - minX < 180) {
    return lines.map(lineToText);
  }

  /*
   * Find a possible large horizontal gap.
   */
  const sortedX = [...xPositions].sort(
    (a, b) => a - b
  );

  let largestGap = 0;
  let splitX = null;

  for (let i = 1; i < sortedX.length; i++) {
    const gap =
      sortedX[i] - sortedX[i - 1];

    if (gap > largestGap) {
      largestGap = gap;

      splitX =
        (sortedX[i] + sortedX[i - 1]) / 2;
    }
  }

  /*
   * Only use column mode when there is a
   * meaningful gap.
   */
  if (!splitX || largestGap < 100) {
    return lines.map(lineToText);
  }

  const left = [];
  const right = [];

  for (const line of lines) {
    const firstItem = line.items[0];

    if (!firstItem) continue;

    if (firstItem.x < splitX) {
      left.push(line);
    } else {
      right.push(line);
    }
  }

  /*
   * Don't use column ordering if one side contains
   * almost all of the page.
   */
  const total = left.length + right.length;

  if (
    left.length < total * 0.15 ||
    right.length < total * 0.15
  ) {
    return lines.map(lineToText);
  }

  /*
   * Two-column CV:
   *
   * left column top-to-bottom
   * then right column top-to-bottom
   */
  return [
    ...left.map(lineToText),
    '',
    ...right.map(lineToText),
  ];
}


/* =========================================================
   PDF LINE TO TEXT
========================================================= */

function lineToText(line) {
  return line.items
    .map((item) => item.text)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}


/* =========================================================
   DOCX EXTRACTION
========================================================= */

async function extractTextFromDocx(file) {
  const { default: mammoth } =
    await import('mammoth');

  const buffer = await file.arrayBuffer();

  const result =
    await mammoth.extractRawText({
      arrayBuffer: buffer,
    });

  if (result.messages?.length) {
    console.warn(
      'DOCX extraction messages:',
      result.messages
    );
  }

  return result.value;
}


/* =========================================================
   TEXT CLEANING
========================================================= */

function cleanText(text) {
  return text
    .replace(/\u00a0/g, ' ')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .trim();
}


/* =========================================================
   HEADING NORMALIZATION
========================================================= */

function normalizeHeading(line) {
  return line
    .trim()
    .replace(/[#:•\-–—]+$/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .trim();
}


/*
 * Handles:
 *
 * REFERENCES
 * References
 * R E F E R E N C E S
 * R  E  F  E  R  E  N  C  E  S
 */
function compactHeading(line) {
  return line
    .trim()
    .replace(/[\s.:•\-–—]+/g, '')
    .toLowerCase();
}


function getCanonicalSection(line) {
  const normal = normalizeHeading(line);

  for (
    const [section, aliases]
    of Object.entries(SECTION_ALIASES)
  ) {
    if (aliases.includes(normal)) {
      return section;
    }
  }

  const compact = compactHeading(line);

  for (
    const [section, aliases]
    of Object.entries(SECTION_ALIASES)
  ) {
    for (const alias of aliases) {
      const aliasCompact =
        compactHeading(alias);

      if (aliasCompact === compact) {
        return section;
      }
    }
  }

  return null;
}


/* =========================================================
   SECTION DETECTION
========================================================= */

function isLikelySectionHeading(line) {
  const trimmed = line.trim();

  if (!trimmed) return false;

  if (getCanonicalSection(trimmed)) {
    return true;
  }

  /*
   * All-caps headings.
   */
  const wordCount =
    trimmed.split(/\s+/).length;

  if (
    trimmed === trimmed.toUpperCase() &&
    /[A-Z]/.test(trimmed) &&
    wordCount <= 5 &&
    trimmed.length <= 45
  ) {
    return true;
  }

  /*
   * Short title-like headings.
   */
  if (
    wordCount <= 4 &&
    trimmed.length <= 35 &&
    /^[A-Za-z &/-]+$/.test(trimmed)
  ) {
    const words = trimmed.split(/\s+/);

    const looksLikeHeading =
      words.every(
        (word) =>
          word.length === 0 ||
          /^[A-Z]/.test(word)
      );

    if (looksLikeHeading) {
      return true;
    }
  }

  return false;
}


/* =========================================================
   SECTION SPLITTING
========================================================= */

function splitIntoSections(text) {
  const lines = text.split('\n');

  const sections = {
    preamble: [],
  };

  let currentSection = 'preamble';

  for (const line of lines) {
    const trimmed = line.trim();

    if (
      trimmed &&
      isLikelySectionHeading(trimmed)
    ) {
      const canonical =
        getCanonicalSection(trimmed) ||
        normalizeHeading(trimmed);

      currentSection = canonical;

      if (!sections[currentSection]) {
        sections[currentSection] = [];
      }

      continue;
    }

    if (!sections[currentSection]) {
      sections[currentSection] = [];
    }

    sections[currentSection].push(trimmed);
  }

  return sections;
}


/* =========================================================
   CONTACT INFORMATION
========================================================= */

function extractEmail(text) {
  const match =
    text.match(EMAIL_REGEX);

  return match
    ? match[0].trim()
    : '';
}


function extractPhone(text) {
  const matches =
    text.match(
      new RegExp(
        PHONE_REGEX.source,
        'g'
      )
    );

  if (!matches) return '';

  /*
   * Avoid returning extremely short numeric
   * fragments as phone numbers.
   */
  const valid = matches.find(
    (value) =>
      value.replace(/\D/g, '').length >= 7
  );

  return valid
    ? valid.trim()
    : '';
}


/* =========================================================
   NAME
========================================================= */

function guessName(preambleLines) {
  for (const line of preambleLines) {
    const value = line.trim();

    if (!value) continue;

    if (EMAIL_REGEX.test(value)) {
      continue;
    }

    if (/\d{3,}/.test(value)) {
      continue;
    }

    if (value.length > 60) {
      continue;
    }

    if (
      value.split(/\s+/).length > 6
    ) {
      continue;
    }

    /*
     * Avoid treating obvious labels as names.
     */
    const lower = value.toLowerCase();

    if (
      [
        'resume',
        'curriculum vitae',
        'cv',
        'profile',
      ].includes(lower)
    ) {
      continue;
    }

    return value
      .replace(/[|,]+$/g, '')
      .trim();
  }

  return '';
}


/* =========================================================
   LOCATION
========================================================= */

function guessLocation(
  preambleLines,
  name
) {
  const locationPattern =
    /^[A-Za-z .'-]{2,40},\s*[A-Za-z .'-]{2,40}$/;

  for (const line of preambleLines) {
    const value = line.trim();

    if (!value || value === name) {
      continue;
    }

    if (EMAIL_REGEX.test(value)) {
      continue;
    }

    if (/\d{3,}/.test(value)) {
      continue;
    }

    if (locationPattern.test(value)) {
      return value;
    }
  }

  return '';
}


/* =========================================================
   SKILLS
========================================================= */

function parseSkills(lines) {
  const text = lines.join('\n');

  if (!text.trim()) {
    return [];
  }

  return text
    .split(/[\n,;•|·]/)
    .map((skill) =>
      skill
        .replace(/^[-*]\s*/g, '')
        .trim()
    )
    .filter(
      (skill) =>
        skill.length >= 2 &&
        skill.length <= 80
    )
    .filter(
      (skill, index, array) =>
        array.findIndex(
          (item) =>
            item.toLowerCase() ===
            skill.toLowerCase()
        ) === index
    );
}


/* =========================================================
   BLOCKS
========================================================= */

function splitIntoBlocks(lines) {
  const blocks = [];

  let current = [];

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed) {
      if (current.length) {
        blocks.push(current);
      }

      current = [];
      continue;
    }

    current.push(trimmed);
  }

  if (current.length) {
    blocks.push(current);
  }

  return blocks;
}


/* =========================================================
   EXPERIENCE
========================================================= */

function parseExperience(lines) {
  const blocks =
    splitIntoBlocks(lines);

  return blocks
    .map((block) => {
      const bullets =
        block.filter((line) =>
          /^[-*•]/.test(line)
        );

      const nonBullets =
        block.filter(
          (line) =>
            !/^[-*•]/.test(line)
        );

      const dateLine =
        nonBullets.find(
          (line) =>
            DATE_RANGE_REGEX.test(line) ||
            YEAR_REGEX.test(line)
        );

      const dateMatch =
        dateLine?.match(
          DATE_RANGE_REGEX
        );

      const headers =
        nonBullets.filter(
          (line) =>
            line !== dateLine
        );

      return {
        title: headers[0] || '',
        company: headers[1] || '',
        dates: dateMatch
          ? dateMatch[0]
          : dateLine || '',
        bullets: bullets.map(
          (bullet) =>
            bullet
              .replace(/^[-*•]\s*/g, '')
              .trim()
        ),
      };
    })
    .filter(
      (item) => item.title
    );
}


/* =========================================================
   EDUCATION
========================================================= */

function parseEducation(lines) {
  const blocks =
    splitIntoBlocks(lines);

  return blocks
    .map((block) => {
      const dateLine =
        block.find(
          (line) =>
            DATE_RANGE_REGEX.test(line) ||
            YEAR_REGEX.test(line)
        );

      const dateMatch =
        dateLine?.match(
          DATE_RANGE_REGEX
        );

      const remaining =
        block.filter(
          (line) =>
            line !== dateLine
        );

      return {
        degree: remaining[0] || '',
        school: remaining[1] || '',
        dates: dateMatch
          ? dateMatch[0]
          : dateLine || '',
      };
    })
    .filter(
      (item) => item.degree
    );
}


/* =========================================================
   PROJECTS
========================================================= */

function parseProjects(lines) {
  const blocks =
    splitIntoBlocks(lines);

  return blocks
    .map((block) => ({
      name: block[0] || '',

      description:
        block
          .slice(1)
          .map((line) =>
            line.replace(
              /^[-*•]\s*/g,
              ''
            )
          )
          .join(' ')
          .trim(),
    }))
    .filter(
      (item) => item.name
    );
}


/* =========================================================
   CERTIFICATIONS
========================================================= */

function parseCertifications(lines) {
  return lines
    .map((line) =>
      line
        .replace(/^[-*•]\s*/g, '')
        .trim()
    )
    .filter(Boolean);
}


/* =========================================================
   REFERENCES
========================================================= */

function parseReferences(lines) {
  return lines
    .map((line) =>
      line
        .replace(/^[-*•]\s*/g, '')
        .trim()
    )
    .filter(Boolean);
}


/* =========================================================
   STRUCTURED RESUME
========================================================= */

function parseStructuredResume(text) {
  const sections =
    splitIntoSections(text);

  const preamble =
    sections.preamble || [];

  const parsed = {
    name: guessName(preamble),

    email: extractEmail(text),

    phone: extractPhone(
      preamble.join('\n')
    ),

    location: guessLocation(
      preamble,
      guessName(preamble)
    ),

    summary:
      (sections.summary || [])
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim(),

    skills: parseSkills(
      sections.skills || []
    ),

    experience: parseExperience(
      sections.experience || []
    ),

    education: parseEducation(
      sections.education || []
    ),

    projects: parseProjects(
      sections.projects || []
    ),

    certifications:
      parseCertifications(
        sections.certifications || []
      ),

    references:
      parseReferences(
        sections.references || []
      ),

    /*
     * Keep the complete extracted text.
     * This is extremely important for AI analysis.
     */
    rawText: text,

    extractionWarnings: [],
  };

  /*
   * Add useful warnings rather than silently
   * pretending extraction was perfect.
   */
  if (!parsed.name) {
    parsed.extractionWarnings.push(
      'Name could not be confidently detected.'
    );
  }

  if (!parsed.email) {
    parsed.extractionWarnings.push(
      'Email address could not be detected.'
    );
  }

  if (!parsed.skills.length) {
    parsed.extractionWarnings.push(
      'Skills section could not be confidently detected.'
    );
  }

  if (!parsed.experience.length) {
    parsed.extractionWarnings.push(
      'Work experience could not be confidently detected.'
    );
  }

  if (!parsed.education.length) {
    parsed.extractionWarnings.push(
      'Education could not be confidently detected.'
    );
  }

  return parsed;
}