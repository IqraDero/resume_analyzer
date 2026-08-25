import { Mail, Phone, MapPin } from 'lucide-react';

export default function ResumePreview({ resume }) {
  if (!resume) return null;

  const hasContact = resume.email || resume.phone || resume.location;

  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display font-semibold text-lg">Resume Preview</h3>
        <span className="text-xs font-mono uppercase tracking-wide text-good bg-good-dim rounded-full px-2.5 py-1">
          Parsed
        </span>
      </div>

      <div className="space-y-6 text-sm">
        <div>
          <h4 className="text-xl font-display font-semibold text-ink">{resume.name || 'Name not found'}</h4>
          {hasContact && (
            <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-ink-soft">
              {resume.email && <span className="inline-flex items-center gap-1.5"><Mail size={14} />{resume.email}</span>}
              {resume.phone && <span className="inline-flex items-center gap-1.5"><Phone size={14} />{resume.phone}</span>}
              {resume.location && <span className="inline-flex items-center gap-1.5"><MapPin size={14} />{resume.location}</span>}
            </div>
          )}
        </div>

        {resume.summary && (
          <Section title="Professional Summary">
            <p className="text-ink-soft leading-relaxed">{resume.summary}</p>
          </Section>
        )}

        {resume.skills?.length > 0 && (
          <Section title="Skills">
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill) => (
                <span key={skill} className="font-mono text-xs bg-blue-dim text-navy rounded-full px-2.5 py-1">
                  {skill}
                </span>
              ))}
            </div>
          </Section>
        )}

        {resume.experience?.length > 0 && (
          <Section title="Experience">
            <div className="space-y-4">
              {resume.experience.map((exp, i) => (
                <div key={i}>
                  <p className="font-medium text-ink">{exp.title}</p>
                  <p className="text-ink-soft">{exp.company}{exp.dates ? ` · ${exp.dates}` : ''}</p>
                  {exp.bullets?.length > 0 && (
                    <ul className="mt-1.5 list-disc list-inside text-ink-soft space-y-1">
                      {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </Section>
        )}

        {resume.education?.length > 0 && (
          <Section title="Education">
            <div className="space-y-2">
              {resume.education.map((ed, i) => (
                <div key={i}>
                  <p className="font-medium text-ink">{ed.degree}</p>
                  <p className="text-ink-soft">{ed.school}{ed.dates ? ` · ${ed.dates}` : ''}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {resume.projects?.length > 0 && (
          <Section title="Projects">
            <div className="space-y-2">
              {resume.projects.map((p, i) => (
                <div key={i}>
                  <p className="font-medium text-ink">{p.name}</p>
                  {p.description && <p className="text-ink-soft">{p.description}</p>}
                </div>
              ))}
            </div>
          </Section>
        )}

        {resume.certifications?.length > 0 && (
          <Section title="Certifications">
            <ul className="list-disc list-inside text-ink-soft space-y-1">
              {resume.certifications.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </Section>
        )}

        {resume.rawText && (
  <details className="border-t border-line pt-5">
    <summary className="cursor-pointer text-sm font-medium text-blue">
      View complete extracted resume text
    </summary>

    <pre className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap rounded-lg bg-paper p-4 text-xs leading-relaxed text-ink-soft">
      {resume.rawText}
    </pre>
  </details>
)}
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h5 className="text-xs font-mono uppercase tracking-wide text-blue mb-2">{title}</h5>
      {children}
    </div>
  );
}
