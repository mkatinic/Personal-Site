// All of the site's text lives here. Edit this file to update the site.

export const profile = {
  name: 'Markan Katinic',
  roles: [
    'Field Engineer, Generator Specialist at GE Vernova',
    'Co-founder of Building Code Assist',
  ],
  location: 'Victoria, BC, Canada',
  email: 'mwkatinic@gmail.com',
  linkedin: 'https://linkedin.com/in/markan-katinic-4175321bb',
  github: 'https://github.com/mkatinic',
};

export const about = [
  'I started as a millwright in the oil industry, then earned a Computer Studies Diploma from Langara College and spent more than two years as a software developer at XPRT Integration.',
  'Today I am a Field Engineer, Generator Specialist at GE Vernova, where I lead inspections, rewinds and repairs on gas and steam generators at sites across North America. I am also a co-founder of Building Code Assist, where I design and build the software.',
];

// `period` is optional. A period ending in 'Present' is shown as a current role.
// `summary` is one paragraph, or a list of paragraphs.
export const experience = [
  {
    role: 'Field Engineer, Generator Specialist',
    company: 'GE Vernova',
    period: 'Jan 2025 – Present',
    summary: [
      'I lead inspections, rewinds and repairs on gas and steam generators in power plants, refineries, mills and mines across North America.',
      'On site I establish and verify LOTO, conduct low and high voltage electrical tests, and report my findings on the health of the generator with recommendations for the next outage.',
      'A highlight has been leading the night shift on the pilot project at the Pensacola wind factory, winding the first two generators as a wind turbine line was converted into a generator production line.',
    ],
  },
  {
    role: 'Co-founder',
    company: 'Building Code Assist',
    link: 'https://buildingcodeassist.ca/',
    period: 'Jun 2026 – Present',
    summary:
      'Building Code Assist helps architects and designers get fast, cited answers to building-code questions and checks their drawings against the code. As co-founder I design and build the systems that power it, from the code search to the drawing analysis.',
  },
  {
    role: 'Software Developer',
    company: 'XPRT Integration',
    period: 'Oct 2022 – Jan 2025',
    summary:
      'Built and shipped software in Objective-C and Python, working across the full development lifecycle.',
  },
  {
    role: 'Millwright',
    company: 'APM',
    period: 'Aug 2018 – Aug 2020',
    summary: 'Installed, maintained and repaired industrial machinery in the oil industry.',
  },
];

export const education = {
  school: 'Langara College',
  credential: 'Computer Studies Diploma',
  period: '2022',
};
