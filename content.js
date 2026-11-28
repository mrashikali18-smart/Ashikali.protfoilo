import resumeUrl from './Ashik_Ali_Resume.pdf?url'
// Edit your details here.
export const profile = {
  email: 'mr.ashikali18@gmail.com',
  phone: '9042143084',
  github: 'https://github.com/mrashikali18-smart',
  linkedin: 'https://www.linkedin.com/in/ashik-ali-a-92b143421',
  resume: resumeUrl,
}
export const nav = ['Home', 'About', 'Skills', 'Education', 'Projects', 'Certifications', 'Contact']
export const roles = ['Full Stack Developer', 'Web Application Developer', 'Future Software Engineer']
export const skills = [
  ['Programming Languages', ['C', 'C++', 'Java', 'Python', 'JavaScript']],
  ['Frontend', ['HTML5', 'CSS3', 'JavaScript', 'React.js']],
  ['Backend', ['Node.js', 'Express.js', 'Django']],
  ['Databases', ['MySQL', 'MongoDB', 'SQLite']],
  ['Authentication & Tools', ['JWT', 'VS Code', 'Git', 'GitHub', 'Postman', 'Canva']],
]
// repo: paste the exact repository URL. Empty = button opens your repository list.
export const projects = [
  {
    key: 'findjobs', title: 'Find Jobs — AI Career Portal', live: 'https://findjobs-phi.vercel.app', repo: '',
    text: 'A full-stack job portal combining job search and application tracking with professional networking features.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Authentication', 'Tailwind CSS'],
    features: ['Job search and applications', 'User profiles and connections', 'Social feed', 'Direct messaging', 'Recruiter applicant pipeline', 'Application review and shortlisting', 'JWT authentication', 'Resume and image uploads', 'Unified search'],
  },
  {
    key: 'correctway', title: 'CorrectWay — AI Career Guidance Portal', live: 'https://correctway-ai.onrender.com/', repo: '',
    text: 'An interactive career guidance platform that helps students explore career paths through a structured assessment.',
    tech: ['Python', 'Django', 'SQLite', 'Rule-Based Scoring Engine'],
    features: ['25-question career-fit quiz', 'Assessment against 20 career profiles', 'Transparent rule-based scoring', 'Explainable results', 'User authentication', 'Quiz result history', 'Career directory', 'Admin panel', 'Responsive interface'],
  },
]
