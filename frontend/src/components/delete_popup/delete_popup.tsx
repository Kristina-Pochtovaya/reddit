import { Button } from '../../components/common/button/button'
import DeleteForeverIcon from '@mui/icons-material/DeleteForever'
import { PopUp } from '../common/pop_up/pop_up'
import ClearIcon from '@mui/icons-material/Clear'
import styles from './delete_popup.module.scss'
import clsx from 'clsx'
import { useDispatch } from 'react-redux'
import { remove } from '../store/post_slice'

export type DeletePopupProps = {
  id: string
  visible: boolean
  setVisible: (visible: boolean) => void
}

export function DeletePopup({ id, visible, setVisible }: DeletePopupProps) {
  const dispatch = useDispatch()

  return (
    <PopUp
      visible={visible}
      className={clsx(styles.popup, visible && styles.popup__visible)}
      onClose={() => setVisible(false)}
    >
      <div className={styles.header}>
        <Button
          onClick={() => setVisible(false)}
          classNames={{
            base: styles.clearButtonWrapper,
            button: styles.clearButton,
          }}
        >
          <ClearIcon sx={{ fontSize: 20 }} />
        </Button>
        <DeleteForeverIcon className={styles.icon} fontSize="small" />
        <h3 className={styles.title}>Delete this post?</h3>
        <h4 className={styles.comment}>
          This action cannot be undone. Your post will be permanently deleted.
        </h4>
      </div>
      <div className={styles.content}>
        <Button
          classNames={{
            base: styles.actionButtonBase,
            button: styles.actionButton,
          }}
          onClick={() => setVisible(false)}
        >
          Cancel
        </Button>
        <Button
          classNames={{
            base: styles.actionButtonBase,
            button: clsx(styles.actionButton, styles.actionButton__remove),
          }}
          onClick={
            () => {
              console.log(id)
              setVisible(false)
              dispatch(remove(id))
            }

            //TO-DO DELETTION POST
          }
        >
          Delete Post
        </Button>
      </div>
    </PopUp>
  )
}
