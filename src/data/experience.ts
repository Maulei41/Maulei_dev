export interface Experience {
  id: string
  i18nKey: string
  type: 'education' | 'work'
  title: string
  organization: string
  date: {
    start: string
    end: string
  }
  description: string
  technologies?: string[]
  highlights?: string[]
}

export const experiences: Experience[] = [
  {
    id: 'china-mobile-graduate-trainee',
    i18nKey: 'china-mobile-graduate-trainee',
    type: 'work',
    title: 'Graduate Trainee',
    organization: 'China Mobile Hong Kong',
    date: {
      start: 'Jul 2026',
      end: 'Present',
    },
    description:
      'Software engineer at China Mobile Hong Kong, delivering standard products and building AI-assisted internal tooling for the Standard Product Delivery Centre.',
    technologies: ['A2P SMS', 'Mobile Cloud', 'HTML', 'CSS', 'JavaScript', 'Excel'],
    highlights: [
      'Deliver standard products in the Standard Product Delivery Centre, focused on A2P SMS and Mobile Cloud; track tickets with the network department',
      'Build AI-assisted internal tools automating ticket submission and reducing human error: a web extension auto-extracts ticket configuration from Excel files',
    ],
  },
  {
    id: 'portalvision-intern',
    i18nKey: 'portalvision-intern',
    type: 'work',
    title: 'Software Engineer Intern',
    organization: 'PORTALVISION Limited',
    date: {
      start: 'May 2025',
      end: 'Aug 2025',
    },
    description:
      'Built and shipped production-ready features for South Asian eHealth communities. Delivered multilingual UI/UX and full-stack backend integrations on weekly sprints.',
    technologies: ['React.js', 'Spring Boot', 'SQL', 'Jaspersoft', 'Java'],
    highlights: [
      'Built multilingual i18n module for React.js eHealth app serving South Asian communities; shipped UI/UX in 4 languages (English, Hindi, Urdu, Nepali)',
      'Developed full-stack Spring Boot backend for iSocial non-profit management system, integrating SQL database and Jaspersoft reporting to serve NGO caseworkers',
      'Owned end-to-end feature delivery across React.js frontend and Spring Boot backend; resolved client-reported bugs and shipped UX improvements on weekly sprints',
    ],
  },
  {
    id: 'hku-beng',
    i18nKey: 'hku-beng',
    type: 'education',
    title: 'Bachelor of Engineering in Computer Science',
    organization: 'The University of Hong Kong',
    date: {
      start: 'Sep 2024',
      end: 'Jun 2026',
    },
    description:
      'Recent Computer Science graduate from HKU, specialising in scalable backends, modern frontends, and practical ML deployment.',
    technologies: ['C++', 'C', 'JavaScript', 'HTML', 'R'],
    highlights: [
      'Specialised in scalable backends, modern frontends, and practical ML deployment throughout the programme',
      'Shipped production-grade projects with Spring Boot, React, and TensorFlow as sole developer and team lead',
    ],
  },
  {
    id: 'hku-space-associate',
    i18nKey: 'hku-space-associate',
    type: 'education',
    title: 'Associate of Engineering in Computer Science',
    organization: 'HKU School of Professional and Continuing Education',
    date: {
      start: 'Sep 2022',
      end: 'Aug 2024',
    },
    description:
      'Completed associate degree with distinction, achieving strong academic performance in computer science fundamentals.',
    technologies: ['Python', 'Java', 'Android Studio', 'SQL'],
    highlights: [
      'GPA: 3.72/4.0',
      'Distinction classification',
      "Principal's Honours List (2023, 2024)",
    ],
  },
]

export const workExperiences = experiences.filter((e) => e.type === 'work')
export const educationExperiences = experiences.filter((e) => e.type === 'education')
