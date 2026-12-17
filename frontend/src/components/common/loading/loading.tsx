import clsx from 'clsx'
import styles from './loading.module.scss'

export type LoadingProps = {
  classNames?: {
    base?: string
    spinner?: string
    header?: string
    comment?: string
  }
}

export function Loading({ classNames }: LoadingProps) {
  return (
    <div className={clsx(styles.base, classNames?.base)}>
      <div className={clsx(styles.spinner, classNames?.spinner)} />
      <h1 className={clsx(styles.header, classNames?.header)}>
        Loading
        <span className={styles.dots}>
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </h1>
      <h3 className={clsx(styles.comment, classNames?.comment)}>
        This might take a few seconds.
      </h3>
    </div>
  )
}
