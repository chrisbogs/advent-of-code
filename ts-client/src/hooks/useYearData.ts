import { useQuery } from '@tanstack/react-query'
import { fetchSolution, type SolutionResult } from '../services/api'

interface Day {
  day: number;
  parts: { part: number; solution: SolutionResult }[];
}

interface YearData {
  year: number;
  days: Day[];
}

const fetchYearData = async (year: number): Promise<YearData> => {
  const days = await Promise.all(
    Array.from({ length: 25 }, async (_, index): Promise<Day> => {
      const day = index + 1
      const parts = await Promise.all(
        [1, 2].map(async (part) => ({
          part,
          solution: await fetchSolution(year, day, part),
        })),
      )
      return { day, parts }
    }),
  )

  return { year, days }
}

export const useYearData = (year: number) => {
  return useQuery({
    queryKey: ['yearData', year],
    queryFn: () => fetchYearData(year),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })
}