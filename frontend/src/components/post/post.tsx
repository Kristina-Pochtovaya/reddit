import { useSelector } from 'react-redux'
import type { Post as PostType } from '../../types/post'
import { Button } from '../common/button/button'
import { Image } from '../common/image/image'
import styles from './post.module.scss'
import { selectUser } from '../store/user_slice'
import { selectAuthed } from '../store/auth_slice'
import { useNavigate } from 'react-router'
import { getPost } from '../store/thunks/posts'
import { useAppDispatch } from '../store/store'
import clsx from 'clsx'
import { DeletePopup } from '../delete_popup/delete_popup'
import { useState } from 'react'

export function Post({
  id,
  title,
  author,
  createdAt,
  editedAt,
  content,
}: PostType) {
  const [popupVisible, setPopupVisible] = useState(false)
  const user = useSelector(selectUser)
  const auth = useSelector(selectAuthed)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  return (
    <div className={styles.base}>
      <div className={styles.header}>
        <div className={styles.author}>
          <Image src={author.avatar} alt="author" width={18} height={18} />
          <div className={styles.authorName}>{author.name} </div>
        </div>
        <div className={styles.circle} />
        <div className={styles.date}>{editedAt ?? createdAt}</div>
      </div>
      <div className={styles.title}>{title}</div>
      <div className={styles.content}>
        {content.type === 'image' && (
          <Image
            classNames={{ image: styles.image }}
            width={350}
            height={350}
            src={content.data}
            alt="post"
          />
        )}
        {content.type === 'link' && (
          <a className={styles.link} href={content.data} target="_blank">
            {content.data}
          </a>
        )}
        {content.type === 'text' && <div>{content.data}</div>}
        {auth && user?.name === author.name && (
          <div className={styles.actions}>
            <Button
              classNames={{ base: styles.buttonBase, button: styles.button }}
              onClick={() => {
                dispatch(getPost(id))
                navigate(`/posts/${id}`)
              }}
            >
              Edit
            </Button>
            <Button
              classNames={{
                base: styles.buttonBase,
                button: clsx(styles.button, styles.button__remove),
              }}
              onClick={() => {
                setPopupVisible(true)
                // dispatch(getPost(id))
                // navigate('/edit')
              }}
            >
              Delete
            </Button>
          </div>
        )}
      </div>
      <DeletePopup
        id={id}
        visible={popupVisible}
        setVisible={setPopupVisible}
      />
    </div>
  )
}
