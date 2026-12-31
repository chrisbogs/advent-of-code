import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchPuzzleInput } from './api'

const { mockGet } = vi.hoisted(() => ({
  mockGet: vi.fn(),
}))

vi.mock('axios', () => ({
  default: {
    create: () => ({ get: mockGet }),
    isAxiosError: (error: unknown) =>
      error !== null &&
      typeof error === 'object' &&
      'isAxiosError' in error &&
      error.isAxiosError === true,
  },
}))

describe('fetchPuzzleInput', () => {
  beforeEach(() => {
    mockGet.mockReset()
  })

  it('requests the NestJS file-reader route and returns its input lines', async () => {
    mockGet.mockResolvedValue({ data: ['line 1', 'line 2'] })

    await expect(fetchPuzzleInput(2015, 1)).resolves.toEqual(['line 1', 'line 2'])
    expect(mockGet).toHaveBeenCalledWith('/api/FileReader/2015/1')
  })

  it('returns null when the server has no input file for a day', async () => {
    mockGet.mockRejectedValue({
      isAxiosError: true,
      response: { status: 404 },
    })

    await expect(fetchPuzzleInput(2026, 25)).resolves.toBeNull()
  })

  it('surfaces server and connection failures', async () => {
    mockGet.mockRejectedValue(
      Object.assign(new Error('Request failed with status code 500'), {
        isAxiosError: true,
        response: { status: 500 },
      }),
    )

    await expect(fetchPuzzleInput(2015, 1)).rejects.toThrow(
      'Failed to fetch input for day 1 in 2015: Request failed with status code 500',
    )
  })
})
