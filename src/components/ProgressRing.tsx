import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { ProgressState } from '../types';
import { formatCalories } from '../utils/format';
import styles from './ProgressRing.module.css';

interface ProgressRingProps {
  consumed: number;
  goal: number;
}

export function ProgressRing({ consumed, goal }: ProgressRingProps) {
  const safeGoal = goal > 0 ? goal : 1;
  const rawPercent = goal > 0 ? (consumed / safeGoal) * 100 : 0;
  
  // Visualmente limitamos el anillo al 100% para que no dé vueltas extrañas,
  // pero mostraremos el porcentaje real en texto.
  const percent = Math.min(Math.max(rawPercent, 0), 100); 

  let state: ProgressState;
  let pathColor: string;
  let trailColor: string;
  
  if (rawPercent <= 95) {
    state = 'ok';
    pathColor = 'hsl(142, 70%, 45%)';
    trailColor = 'hsla(142, 70%, 45%, 0.1)';
  } else if (rawPercent <= 105) {
    state = 'near';
    pathColor = 'hsl(36, 94%, 55%)';
    trailColor = 'hsla(36, 94%, 55%, 0.1)';
  } else {
    state = 'over';
    pathColor = 'hsl(0, 84%, 58%)';
    trailColor = 'hsla(0, 84%, 58%, 0.1)';
  }

  const displayPercent = Math.round(rawPercent);

  return (
    <div className={styles.container}>
      <div className={styles.ring}>
        <CircularProgressbar
          value={percent} 
          maxValue={100}
          text={`${displayPercent}%`} 
          styles={buildStyles({
            pathColor,
            textColor: 'var(--text-primary)',
            trailColor,
            pathTransitionDuration: 0.5,
          })}
        />
      </div>
      
      <div className={styles.info}>
        <div className={styles.stats}>
          <span className={styles.consumed}>{formatCalories(consumed)}</span>
          <span className={styles.divider}>/</span>
          <span className={styles.goal}>{formatCalories(goal)}</span>
        </div>
      </div>
    </div>
  );
}