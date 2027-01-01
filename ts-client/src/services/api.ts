import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

export type SolutionResult =
  | { status: 'available'; value: string }
  | { status: 'input-unavailable' }
  | { status: 'not-implemented' }
  | { status: 'not-applicable' }

class SolutionRequestError extends Error {
  constructor(year: number, day: number, part: number, cause: unknown) {
    const detail = cause instanceof Error ? cause.message : String(cause)
    super(`Failed to fetch solution for day ${day} part ${part} in ${year}: ${detail}`)
    this.name = 'SolutionRequestError'
    this.cause = cause
  }

  readonly cause: unknown
}

export const fetchSolution = async (
  year: number,
  day: number,
  part: number,
): Promise<SolutionResult> => {
  if (day === 25 && part === 2) {
    return { status: 'not-applicable' }
  }

  try {
    const response = await apiClient.get<string>(`/Year/${year}/${day}/${part}`)
    return { status: 'available', value: response.data }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        return { status: 'input-unavailable' }
      }
      if (error.response?.status === 501) {
        return { status: 'not-implemented' }
      }
    }

    throw new SolutionRequestError(year, day, part, error)
  }
}
