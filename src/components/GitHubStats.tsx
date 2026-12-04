import { useEffect, useState } from "react";
import { Folder, Github, AlertCircle, Network } from 'lucide-react';
import { githubStaticData } from '../data/github';

const FETCH_CACHE_KEY = 'gh_portfolio_cache';
const CACHE_TTL = 1000 * 60 * 10; // 10 minutes

interface CachedData {
  timestamp: number;
  data: {
    user: any;
    repos: any[];
  };
}

function getCached(): CachedData | null {
  try {
    const raw = sessionStorage.getItem(FETCH_CACHE_KEY);
    if (!raw) return null;
    const parsed: CachedData = JSON.parse(raw);
    if (Date.now() - parsed.timestamp > CACHE_TTL) return null;
    return parsed;
  } catch {
    return null;
  }
}

function setCache(data: CachedData) {
  try {
    sessionStorage.setItem(FETCH_CACHE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

export function GitHubStats() {
  const [user, setUser] = useState<any>(null);
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      const cached = getCached();
      if (cached && !cancelled) {
        setUser(cached.data.user);
        setRepos(cached.data.repos);
        setLoading(false);
        setError(null);
        return;
      }

      setLoading(true);
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/dvijdhake01', {
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch('https://api.github.com/users/dvijdhake01/repos?per_page=100&sort=updated', {
            headers: { Accept: 'application/vnd.github+json' },
          }),
        ]);

        if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API request failed');

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        if (!cancelled) {
          setUser(userData);
          setRepos(Array.isArray(reposData) ? reposData : []);
          setError(null);
          setCache({ timestamp: Date.now(), data: { user: userData, repos: reposData } });
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(err?.message ?? 'Failed to load GitHub data');
          // fall back to static data
          setUser(null);
          setRepos(githubStaticData.sampleRepos);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0);
  const languages = new Set(repos.map((r) => r.language).filter(Boolean));
  const recentlyUpdated = repos.slice(0, 6);

  return (
    <section id="github" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-heading font-bold text-primary-text">
            Building in <span className="text-accent-primary">Public</span>
          </h2>
          <p className="text-secondary-text mt-2">Public repositories, stars, and recent activity for dvijdhake01.</p>
        </div>

        {/* External GitHub Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="glass rounded-2xl p-6 h-48 flex flex-col justify-between border border-dark-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-secondary-text/70 uppercase tracking-wider">Public Repos</p>
                <p className="text-2xl font-heading font-bold text-primary-text">
                  {user?.public_repos ?? githubStaticData.sampleRepos.length}
                </p>
              </div>
              <Folder className="h-8 w-8 text-accent-primary/20" />
            </div>
            <p className="text-xs text-secondary-text">Repository count from GitHub API</p>
          </div>
          <div className="glass rounded-2xl p-6 h-48 flex flex-col justify-between border border-dark-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-secondary-text/70 uppercase tracking-wider">Stars</p>
                <p className="text-2xl font-heading font-bold text-primary-text">{totalStars}</p>
              </div>
              <Github className="h-8 w-8 text-accent-primary/20" />
            </div>
            <p className="text-xs text-secondary-text">Total stars across public repos</p>
          </div>
          <div className="glass rounded-2xl p-6 h-48 flex flex-col justify-between border border-dark-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-secondary-text/70 uppercase tracking-wider">Followers</p>
                <p className="text-2xl font-heading font-bold text-primary-text">
                  {user?.followers ?? 0}
                </p>
              </div>
              <div className="h-8 w-8 rounded-full bg-accent-secondary/20 text-accent-secondary flex items-center justify-center font-bold text-xs">
                +{user?.followers ?? 0}
              </div>
            </div>
            <p className="text-xs text-secondary-text">Followers on GitHub</p>
          </div>
          <div className="glass rounded-2xl p-6 h-48 flex flex-col justify-between border border-dark-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-secondary-text/70 uppercase tracking-wider">Languages</p>
                <p className="text-2xl font-heading font-bold text-primary-text">{languages.size}</p>
              </div>
              <Network className="h-8 w-8 text-accent-primary/20" />
            </div>
            <p className="text-xs text-secondary-text">Distinct languages detected</p>
          </div>
        </div>

        {/* Error / Status */}
        {error && (
          <div className="mb-8 glass rounded-xl p-4 border border-red-500/20 bg-red-500/5">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <span className="text-sm text-red-400">
                GitHub API temporarily unavailable ({error}). Showing static fallback.
              </span>
            </div>
          </div>
        )}
        {loading && (
          <div className="mb-8 flex items-center gap-3 text-secondary-text">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/10 border-t-accent-primary" />
            <span className="text-sm">Loading GitHub data…</span>
          </div>
        )}

        {/* Recently Updated Repositories */}
        <div className="mb-12">
          <h3 className="text-xl font-heading font-semibold text-primary-text mb-6">Recently Updated Repositories</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentlyUpdated.map((repo: any) => (
              <div key={repo.id || repo.name} className="glass rounded-xl p-4 border border-dark-border">
                <div className="flex items-center gap-2 mb-2">
                  <Github className="w-4 h-4 text-secondary-text/50" />
                  <span className="text-sm font-medium text-primary-text">{repo.name}</span>
                </div>
                <p className="text-xs text-secondary-text line-clamp-2 mb-3">
                  {repo.description ?? 'No description'}
                </p>
                <div className="flex items-center gap-2 text-xs text-secondary-text">
                  {repo.language && (
                    <span className="w-2 h-2 rounded-full bg-accent-primary shrink-0" />
                  )}
                  {repo.language}
                  <span className="ml-2">·</span>
                  <span>{new Date(repo.updated_at ?? repo.updatedAt).toLocaleDateString(undefined, { year: 'numeric' })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* External Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-dark-card">
            <img
              src={githubStaticData.detailCardUrl}
              alt="GitHub profile details card"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-dark-card">
            <img
              src={githubStaticData.statsCardUrl}
              alt="GitHub stats card"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-dark-card mb-12">
          <img
            src={githubStaticData.contributionGraphUrl}
            alt="GitHub contribution graph"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={githubStaticData.profileLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl border border-dark-border bg-dark-card/40 text-sm font-medium text-primary-text hover:border-accent-primary hover:bg-dark-card transition-all"
          >
            <Github className="w-4 h-4 mr-2" /> GitHub Profile
          </a>
          <a
            href={githubStaticData.reposLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl border border-dark-border bg-dark-card/40 text-sm font-medium text-primary-text hover:border-accent-primary hover:bg-dark-card transition-all"
          >
            Repositories
          </a>
        </div>

        <p className="mt-8 text-center text-xs text-secondary-text/60">
          Statistics are fetched from the public GitHub API without authentication and may reflect only the
          most recent 100 public repositories. External cards are hosted by github-profile-summary-cards
          and github-readme-activity-graph.
        </p>
      </div>
    </section>
  );
}
