import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchSolution } from './api'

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

describe('fetchSolution', () => {
  beforeEach(() => {
    mockGet.mockReset()
  })

  it('requests the NestJS solution route and returns its plain-text result', async () => {
    mockGet.mockResolvedValue({ data: 'solution result' })

    await expect(fetchSolution(2015, 1, 1)).resolves.toEqual({
      status: 'available',
      value: 'solution result',
    })
    expect(mockGet).toHaveBeenCalledWith('/Year/2015/1/1')
  })

  it('shows missing input and unimplemented solvers as unavailable', async () => {
    mockGet.mockRejectedValue({
      isAxiosError: true,
      response: { status: 404 },
    })

    await expect(fetchSolution(2026, 1, 1)).resolves.toEqual({
      status: 'input-unavailable',
    })

    mockGet.mockRejectedValue({
      isAxiosError: true,
      response: { status: 501 },
    })

    await expect(fetchSolution(2015, 25, 1)).resolves.toEqual({
      status: 'not-implemented',
    })
  })

  it('does not request day 25 part 2', async () => {
    await expect(fetchSolution(2015, 25, 2)).resolves.toEqual({
      status: 'not-applicable',
    })
    expect(mockGet).not.toHaveBeenCalled()
  })

  it('surfaces server and connection failures', async () => {
    mockGet.mockRejectedValue(
      Object.assign(new Error('Request failed with status code 500'), {
        isAxiosError: true,
        response: { status: 500 },
      }),
    )

    await expect(fetchSolution(2015, 1, 1)).rejects.toThrow(
      'Failed to fetch solution for day 1 part 1 in 2015: Request failed with status code 500',
    )
  })
})
