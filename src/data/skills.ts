// Centralized skills data
// `usage: 'project'` = used in actual projects
// `usage: 'explored'` = explored via coursework / hands-on labs

export interface Skill {
  name: string;
  usage: 'project' | 'explored';
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: '💻',
    skills: [
      { name: 'C', usage: 'explored' },
      { name: 'C++', usage: 'explored' },
      { name: 'JavaScript', usage: 'project' },
      { name: 'TypeScript', usage: 'project' },
      { name: 'SQL', usage: 'explored' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: '🎨',
    skills: [
      { name: 'HTML5', usage: 'project' },
      { name: 'CSS3', usage: 'project' },
      { name: 'React', usage: 'project' },
      { name: 'Tailwind CSS', usage: 'project' },
      { name: 'Vite', usage: 'project' },
      { name: 'Responsive Web Design', usage: 'explored' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', usage: 'project' },
      { name: 'Express.js', usage: 'project' },
      { name: 'SQLite', usage: 'project' },
      { name: 'REST APIs', usage: 'project' },
      { name: 'JSON', usage: 'project' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    icon: '☁️',
    skills: [
      { name: 'Google Cloud Platform', usage: 'project' },
      { name: 'Compute Engine', usage: 'explored' },
      { name: 'Cloud Run', usage: 'explored' },
      { name: 'Google Kubernetes Engine', usage: 'explored' },
      { name: 'BigQuery', usage: 'explored' },
      { name: 'Cloud Storage', usage: 'explored' },
      { name: 'Identity and Access Management', usage: 'explored' },
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    icon: '🤖',
    skills: [
      { name: 'Gemini', usage: 'explored' },
      { name: 'Google AI Studio', usage: 'explored' },
      { name: 'OpenAI API Integration', usage: 'explored' },
      { name: 'Google Cloud Speech-to-Text', usage: 'explored' },
      { name: 'Google Cloud Text-to-Speech', usage: 'explored' },
      { name: 'AI-Assisted Development', usage: 'explored' },
      { name: 'Data Structures and Algorithms', usage: 'project' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Development Tools',
    icon: '🔧',
    skills: [
      { name: 'Git', usage: 'project' },
      { name: 'GitHub', usage: 'project' },
      { name: 'Terraform', usage: 'explored' },
      { name: 'Kubernetes', usage: 'explored' },
      { name: 'Cloud Build', usage: 'explored' },
      { name: 'Cloud Deploy', usage: 'explored' },
      { name: 'CI/CD Fundamentals', usage: 'explored' },
      { name: 'Vercel', usage: 'project' },
      { name: 'Render', usage: 'project' },
      { name: 'Visual Studio Code', usage: 'project' },
    ],
  },
];
