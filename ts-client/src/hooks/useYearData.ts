import { useQuery } from '@tanstack/react-query'
import { fetchPuzzleInput } from '../services/api'

interface Day {
  day: number;
  input: string[] | null;
}

interface YearData {
  year: number;
  days: Day[];
}

const fetchYearData = async (year: number): Promise<YearData> => {
  const days = await Promise.all(
    Array.from({ length: 25 }, async (_, index): Promise<Day> => {
      const day = index + 1
      return { day, input: await fetchPuzzleInput(year, day) }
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