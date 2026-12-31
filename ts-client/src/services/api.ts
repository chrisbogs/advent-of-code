import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

class PuzzleInputRequestError extends Error {
  constructor(year: number, day: number, cause: unknown) {
    const detail = cause instanceof Error ? cause.message : String(cause)
    super(`Failed to fetch input for day ${day} in ${year}: ${detail}`)
    this.name = 'PuzzleInputRequestError'
    this.cause = cause
  }

  readonly cause: unknown
}

export const fetchPuzzleInput = async (
  year: number,
  day: number,
): Promise<string[] | null> => {
  try {
    const response = await apiClient.get<string[]>(
      `/api/FileReader/${year}/${day}`,
    )
    return response.data
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null
    }

    throw new PuzzleInputRequestError(year, day, error)
  }
}
