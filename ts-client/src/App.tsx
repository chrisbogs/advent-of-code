import { useState } from 'react'
import YearResults from './components/YearResults'
import { useYearData } from './hooks/useYearData'
import styles from './App.module.css'

function App() {
    const [selectedYear, setSelectedYear] = useState<number>(2026)
    const { data: yearData, isLoading, error } = useYearData(selectedYear)

  const years = Array.from({ length: 12 }, (_, i) => 2026 - i)

  return (
      <div className={styles.app}>
          <h1>Advent of Code Puzzle Inputs</h1>
          <p>
              Solution results will be available after the solvers are migrated
              to NestJS.
          </p>

          <nav className={styles.yearSelector}>
              {years.map((year) => (
                  <button
                      key={year}
                      onClick={() => setSelectedYear(year)}
                      className={selectedYear === year ? styles.activeYear : styles.yearButton}
            >
                      {year}
            </button>
              ))}
          </nav>

          {error && <div className={styles.error}>{(error as Error).message}</div>}

          {isLoading && <div className={styles.loading}>Loading...</div>}

          {yearData && !isLoading && (
              <YearResults year={yearData.year} days={yearData.days} />
          )}
      </div>
  )
}

export default App
