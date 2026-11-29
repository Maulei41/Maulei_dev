export interface Project {
  id: string
  i18nKey: string
  title: string
  period?: string
  description: string
  longDescription: string
  technologies: string[]
  github?: string
  liveUrl?: string
  image?: string
  impact: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'university-hall',
    i18nKey: 'university-hall',
    title: 'University Hall Website',
    period: 'May 2026 – Present',
    description: '7-page React SPA shipped as a WordPress mu-plugin for a historic HKU hall',
    longDescription:
      'Shipped a 7-page React SPA as a WordPress mu-plugin for University Hall, HKU. Staff manage content right beside the React build, with no headless CMS.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'WordPress', 'PHP'],
    github: 'https://github.com/Maulei41/University_Hall.dev',
    liveUrl: 'https://uhall.hku.hk/',
    impact: 'Zero-error TypeScript mu-plugin with dark academia design and admissions forms',
    featured: true,
  },
  {
    id: 'spendify',
    i18nKey: 'spendify',
    title: 'Spendify – Personal Finance Tracker',
    period: 'Sep 2025 – Apr 2026',
    description: 'Spring Boot REST API with OCR receipt processing and CI/CD',
    longDescription:
      'Architected a Spring Boot RESTful API backend with layered Controller/Service/Repository architecture. CI/CD via GitHub Actions deploys to production.',
    technologies: ['Spring Boot', 'Java', 'Microsoft SQL Server', 'JWT', 'GitHub Actions', 'Tesseract OCR'],
    github: 'https://github.com/Maulei41/Spendify',
    impact: 'OCR pipeline cuts manual expense entry time by 80%; CI/CD deploys on every merge',
    featured: true,
  },
  {
    id: 'money-detector',
    i18nKey: 'money-detector',
    title: 'Money Detector',
    period: 'Feb 2024 – Apr 2024',
    description: 'On-device Android banknote classifier built with TensorFlow Lite',
    longDescription:
      'Built an Android banknote denomination classifier in Java with TensorFlow Lite, processing images on-device. A CNN trained on 500+ images, 8 classes.',
    technologies: ['Java', 'TensorFlow Lite', 'Android', 'Teachable Machine', 'CNN'],
    github: 'https://github.com/Maulei41/Money_Detector',
    impact: '70% accuracy on variable-quality captures, outperforming naive baseline by 30pp',
    featured: true,
  },
  {
    id: 'pose-monitor',
    i18nKey: 'pose-monitor',
    title: 'Pose-Monitor',
    period: 'Sep 2023 – Apr 2024',
    description: 'Real-time plank pose monitoring with MoveNet pose estimation',
    longDescription:
      'Led a 4-person team building a real-time plank pose monitor in Python and Streamlit, with MoveNet Lightning and a TensorFlow classifier.',
    technologies: ['Python', 'Streamlit', 'TensorFlow', 'MoveNet Lightning', 'Pose Estimation'],
    github: 'https://github.com/Maulei41/Pose-Monitor',
    impact: '80% pose classification accuracy with 200ms inference latency for real-time feedback',
    featured: true,
  },
]
