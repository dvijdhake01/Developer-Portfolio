// GitHub static data for the "Building in Public" dashboard
// This mirrors dvijdhake01's public GitHub profile for fallback display

export interface RepoStat {
  name: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  url: string;
}

export const githubStaticData = {
  username: 'dvijdhake01',
  profileLink: 'https://github.com/dvijdhake01',
  reposLink: 'https://github.com/dvijdhake01?tab=repositories',
  detailCardUrl:
    'https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=dvijdhake01&theme=github_dark',
  statsCardUrl:
    'https://github-profile-summary-cards.vercel.app/api/cards/stats?username=dvijdhake01&theme=github_dark',
  languageCardUrl:
    'https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=dvijdhake01&theme=github_dark',
  contributionGraphUrl:
    'https://github-readme-activity-graph.vercel.app/graph?username=dvijdhake01&theme=github-compact&hide_border=true',
  sampleRepos: [
    {
      name: 'CleanStreet',
      description: 'Full-stack civic waste reporting platform.',
      stars: 0,
      forks: 0,
      language: 'TypeScript',
      updatedAt: '2025',
      url: 'https://github.com/dvijdhake01/CleanStreet',
    },
    {
      name: 'Music-Playlist-Manager',
      description: 'Doubly linked list visualization simulator.',
      stars: 0,
      forks: 0,
      language: 'TypeScript',
      updatedAt: '2025',
      url: 'https://github.com/dvijdhake01/Music-Playlist-Manager',
    },
    {
      name: 'AI-Language-Tutor',
      description: 'Multilingual language-learning application.',
      stars: 0,
      forks: 0,
      language: 'JavaScript',
      updatedAt: '2025',
      url: 'https://github.com/dvijdhake01/AI-Language-Tutor',
    },
  ],
};
