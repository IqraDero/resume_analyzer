// Temporary data used only to build and preview the UI in Phase 1.
// This is NOT used once real parsing (Phase 2) and the real AI API (Phase 3) are wired in.

export const MOCK_PARSED_RESUME = {
  name: 'Jordan Ahmed',
  email: 'jordan.ahmed@example.com',
  phone: '+92 300 1234567',
  location: 'Islamabad, Pakistan',
  summary: 'Frontend developer with experience building responsive web applications using React and modern JavaScript tooling.',
  skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Git', 'Tailwind CSS'],
  experience: [
    {
      title: 'Frontend Developer Intern',
      company: 'Northline Labs',
      dates: 'Jun 2025 – Present',
      bullets: [
        'Built reusable UI components for an internal dashboard.',
        'Collaborated with designers to implement responsive layouts.',
      ],
    },
  ],
  education: [
    { degree: 'BS Information Technology', school: 'COMSATS University', dates: '2022 – 2026' },
  ],
  projects: [
    { name: 'Task Tracker', description: 'A React + Tailwind kanban board with local persistence.' },
  ],
  certifications: [],
};

export const MOCK_ANALYSIS = {
  score: 82,
  strengths: [
    'Clear, well-structured experience section',
    'Strong relevant technical skills for a frontend role',
    'Concrete project work supporting the skills listed',
  ],
  weaknesses: [
    {
      title: 'Professional Summary',
      detail: 'Your summary is too generic and does not clearly communicate your specialization or target role.',
    },
    {
      title: 'Missing Metrics',
      detail: 'Experience bullets describe tasks but do not include measurable outcomes or impact.',
    },
  ],
  suggestions: [
    {
      title: 'Improve Professional Summary',
      detail: 'Mention your target role, strongest technical skills, and the type of position you are targeting.',
    },
    {
      title: 'Add Measurable Achievements',
      detail: 'Where possible, quantify the impact of your work, e.g. "Reduced page load time by 30%."',
    },
    {
      title: 'Add Relevant Keywords',
      detail: 'Incorporate keywords from the job description such as TypeScript and testing frameworks.',
    },
  ],
  keywordAnalysis: {
    matched: ['React', 'JavaScript', 'Git', 'HTML', 'CSS'],
    missing: ['TypeScript', 'Docker', 'AWS', 'Testing'],
    matchPercentage: 72,
  },
};

export const MOCK_CHAT_SUGGESTIONS = [
  'Improve my summary',
  'Find missing keywords',
  'Improve my experience',
  'How can I increase my score?',
];
