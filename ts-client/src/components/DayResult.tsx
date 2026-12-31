import styles from './DayResult.module.css'

interface DayResultProps {
  day: number;
  input: string[] | null;
}

function DayResult({ day, input }: DayResultProps) {
  return (
      <div className={styles.resultCard}>
      <h3>Day {day}</h3>
      {input ? (
        <pre className={styles.resultCode}>{input.join('\n')}</pre>
      ) : (
        <p className={styles.noResult}>Input unavailable</p>
      )}
    </div>
  )
}

export default DayResult
