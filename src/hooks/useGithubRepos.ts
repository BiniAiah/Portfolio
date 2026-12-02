import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

export interface GithubRepo {
  id: number
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  fork: boolean
  archived: boolean
}

interface GithubCache {
  savedAt: number
  repos: GithubRepo[]
}

const CACHE_KEY = 'portfolio-github-repos'
const CACHE_TTL = 1000 * 60 * 30

function readCache(maxAge: number = CACHE_TTL): GithubRepo[] | null {
  if (typeof window === 'undefined') return null

  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as GithubCache
    if (!Array.isArray(parsed.repos)) return null
    if (Date.now() - parsed.savedAt > maxAge) return null

    return parsed.repos
  } catch {
    return null
  }
}

function writeCache(repos: GithubRepo[]) {
  if (typeof window === 'undefined') return

  try {
    const payload: GithubCache = { savedAt: Date.now(), repos }
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // Session storage can be unavailable; the fetch still works.
  }
}

export function useGithubRepos() {
  const [repos, setRepos] = useState<GithubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const cached = readCache()
    if (cached) {
      setRepos(cached)
      setLoading(false)
      return
    }

    const controller = new AbortController()

    const load = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${profile.githubUsername}/repos?per_page=100&sort=updated`,
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          },
        )

        if (!response.ok) {
          throw new Error(`GitHub API returned ${response.status}`)
        }

        const data = (await response.json()) as GithubRepo[]
        const filtered = data
          .filter(
            (repo) =>
              !repo.fork &&
              !repo.archived &&
              repo.name.toLowerCase() !== profile.githubUsername.toLowerCase(),
          )
          .sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))

        setRepos(filtered)
        writeCache(filtered)
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          const stale = readCache(Number.POSITIVE_INFINITY)
          if (stale) {
            setRepos(stale)
          } else {
            setError('Could not load GitHub repositories right now.')
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    load()
    return () => controller.abort()
  }, [])

  return { repos, loading, error }
}
