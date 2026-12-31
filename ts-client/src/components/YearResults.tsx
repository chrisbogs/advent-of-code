import DayResult from './DayResult'
import styles from './YearResults.module.css'

interface Day {
  day: number;
  input: string[] | null;
}

interface YearResultsProps {
  year: number;
  days: Day[];
}

function YearResults({ year, days }: YearResultsProps) {
  const sortedDays = [...days].sort((a, b) => a.day - b.day)
  
  return (
      <div className={styles.container}>
          <h2 className={styles.title}>Year {year}</h2>
          <div className={styles.resultsGrid}>
        {sortedDays.map((day) => (
          <DayResult key={day.day} day={day.day} input={day.input} />
        ))}
      </div>
          {days.length === 0 && <p className={styles.noResults}>No results available for this year.</p>}
    </div>
  )
}

export default YearResults
