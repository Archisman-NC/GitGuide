import type { User, Repo, AppError, ErrorCategory } from './types';

// Concrete error class to unify the AppError contract inside the service
export class GitHubError extends Error implements AppError {
  public type: ErrorCategory;
  constructor(type: ErrorCategory, message: string) {
    super(message);
    this.type = type;
    this.name = 'GitHubError';
  }
}

// ----------------------------------------------------
// Normalizers (Mappers - Boundary Enforcement)
// ----------------------------------------------------

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapUser = (apiUser: any): User => {
  if (!apiUser.id || !apiUser.login) {
    throw new GitHubError('UNKNOWN', 'Malformed User entity from GitHub');
  }
  return {
    id: apiUser.id,
    login: apiUser.login,
    avatar_url: apiUser.avatar_url || '',
  };
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapRepo = (apiRepo: any): Repo => {
  if (!apiRepo.id || !apiRepo.name) {
    throw new GitHubError('UNKNOWN', 'Malformed Repo entity from GitHub');
  }
  return {
    id: apiRepo.id,
    name: apiRepo.name,
    description: apiRepo.description || null,
    stargazers_count: apiRepo.stargazers_count || 0,
    forks_count: apiRepo.forks_count || 0,
    language: apiRepo.language || null,
    html_url: apiRepo.html_url || '',
  };
};

// ----------------------------------------------------
// Response Processing
// ----------------------------------------------------

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    // 403 usually triggers when rate limited
    if (response.status === 403 || response.status === 429) {
      // Safely check if response is JSON and handle rate limit body
      const data = await response.json().catch(() => ({}));
      if (data.message && typeof data.message === 'string' && data.message.includes('API rate limit exceeded')) {
        throw new GitHubError('RATE_LIMIT', 'GitHub API rate limit exceeded. Please try again later.');
      }
      throw new GitHubError('RATE_LIMIT', 'API rate limit exceeded or access forbidden.');
    }
    
    throw new GitHubError('UNKNOWN', `API error: ${response.status} ${response.statusText}`);
  }
  return response;
};

// ----------------------------------------------------
// Core Services (Pure Functions)
// ----------------------------------------------------

const BASE_URL = 'https://api.github.com';

export const searchUsers = async (query: string): Promise<User[]> => {
  if (!query.trim()) return [];
  
  try {
    const response = await fetch(`${BASE_URL}/search/users?q=${encodeURIComponent(query)}`);
    await handleResponse(response);
    
    const data = await response.json();
    if (!data.items || !Array.isArray(data.items)) {
      throw new GitHubError('UNKNOWN', 'Invalid response format from GitHub API (missing items)');
    }
    
    return data.items.map(mapUser);
  } catch (error) {
    if (error instanceof GitHubError) {
      throw error;
    }
    if (error instanceof TypeError) {
      throw new GitHubError('NETWORK', 'Network error occurred. Please check your internet connection.');
    }
    throw new GitHubError('UNKNOWN', error instanceof Error ? error.message : 'An unexpected error occurred while searching users.');
  }
};

export const getUserRepos = async (username: string): Promise<Repo[]> => {
  if (!username.trim()) return [];

  try {
    const response = await fetch(`${BASE_URL}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`);
    await handleResponse(response);
    
    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new GitHubError('UNKNOWN', 'Invalid response format from GitHub API (expected array)');
    }
    
    return data.map(mapRepo);
  } catch (error) {
    if (error instanceof GitHubError) {
      throw error;
    }
    if (error instanceof TypeError) {
      throw new GitHubError('NETWORK', 'Network error occurred. Please check your internet connection.');
    }
    throw new GitHubError('UNKNOWN', error instanceof Error ? error.message : 'An unexpected error occurred while fetching repositories.');
  }
};
