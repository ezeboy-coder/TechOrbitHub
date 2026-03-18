import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://api.techorbithub.com'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth-storage')
    if (token) {
      try {
        const parsed = JSON.parse(token)
        if (parsed.state?.token) {
          config.headers.Authorization = `Bearer ${parsed.state.token}`
        }
      } catch {
        // Ignore parsing errors
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth-storage')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const endpoints = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    me: '/auth/me',
  },
  blog: {
    list: '/blog',
    detail: (slug: string) => `/blog/${slug}`,
  },
  marketplace: {
    list: '/marketplace',
    detail: (id: string) => `/marketplace/${id}`,
  },
  caseStudies: {
    list: '/case-studies',
    detail: (slug: string) => `/case-studies/${slug}`,
  },
} as const
