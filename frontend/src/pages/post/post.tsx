import { PostForm } from '../../components/post_form/post_form'
import type { modeTypes } from '../../types/post'
import styles from './post.module.scss'

export type CreatePostProps = {
  mode: keyof typeof modeTypes
}

export function Post({ mode }: CreatePostProps) {
  return (
    <div className={styles.base}>
      <div className={styles.container}>
        <PostForm mode={mode} />
      </div>
    </div>
  )
}
