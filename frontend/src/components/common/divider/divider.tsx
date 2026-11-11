import clsx from 'clsx'
import styles from './divider.module.scss'

export type DividerProps = {
  className?: string
}

export function Divider({ className }: DividerProps) {
  return <div className={clsx(styles.base, className)} />
}
