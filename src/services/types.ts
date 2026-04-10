export type ErrorCategory = 'RATE_LIMIT' | 'NETWORK' | 'UNKNOWN';

export interface AppError {
  type: ErrorCategory;
  message: string;
}

export interface User {
  id: number;
  login: string;
  avatar_url: string;
}

export interface Repo {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
}
