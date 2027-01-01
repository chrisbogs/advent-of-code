import styles from './DayResult.module.css'
import type { SolutionResult } from '../services/api'

interface DayResultProps {
  day: number;
  parts: { part: number; solution: SolutionResult }[];
}

function DayResult({ day, parts }: DayResultProps) {
  return (
    <div className={styles.resultCard}>
      <h3>Day {day}</h3>
      {parts.map(({ part, solution }) => (
        <section key={part} className={styles.solutionPart}>
          <h4>Part {part}</h4>
          {solution.status === 'available' ? (
            <pre className={styles.resultCode}>{solution.value}</pre>
          ) : (
            <p className={styles.noResult}>
              {solution.status === 'input-unavailable' && 'Input unavailable'}
              {solution.status === 'not-implemented' && 'Solution not implemented'}
              {solution.status === 'not-applicable' && 'Not applicable'}
            </p>
          )}
        </section>
      ))}
    </div>
  )
}

export default DayResult
