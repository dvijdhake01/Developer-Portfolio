// Currently learning bento items

export interface LearningItem {
  title: string;
  description: string;
}

export const currentlyLearning: LearningItem[] = [
  {
    title: 'Advanced Full Stack Development',
    description: 'Deepening React, Node.js and TypeScript skills through practical projects.',
  },
  {
    title: 'Google Cloud Architecture',
    description: 'Exploring cloud-native design patterns, scaling and reliability on Google Cloud.',
  },
  {
    title: 'Terraform and Infrastructure as Code',
    description: 'Learning declarative infrastructure management for repeatable, version-controlled deployments.',
  },
  {
    title: 'Kubernetes',
    description: 'Studying container orchestration, deployments, services and cluster management.',
  },
  {
    title: 'DevOps and CI/CD',
    description: 'Building automated build, test and deployment pipelines with Cloud Build and Cloud Deploy.',
  },
  {
    title: 'Artificial Intelligence and Automation',
    description: 'Integrating AI APIs, speech services and intelligent automation into applications.',
  },
  {
    title: 'Data Structures and Algorithms',
    description: 'Strengthening problem-solving foundations through C, C++ and algorithm analysis.',
  },
  {
    title: 'Application Security',
    description: 'Exploring identity management, service accounts and cloud security fundamentals.',
  },
];
