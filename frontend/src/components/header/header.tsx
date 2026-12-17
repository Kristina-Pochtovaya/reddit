import clsx from 'clsx'
import styles from './header.module.scss'
import { SearchField } from '../search_field/search_field'
import { Image } from '../common/image/image'
import { Button } from '../common/button/button'
import logo from '../../assets/logo.jpg'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { selectAuthed, setAuthed, setLogin } from '../store/auth_slice'
import avatar_default from '../../assets/avatar_default.png'
import { clearCurrentUser, selectUser } from '../store/user_slice'

export type HeaderProps = {
  searchEnabled?: boolean
  classNames?: {
    base?: string
    container?: string
  }
}

export function Header({ searchEnabled = true, classNames }: HeaderProps) {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const authed = useSelector(selectAuthed)
  const user = useSelector(selectUser)

  return (
    <div className={clsx(styles.base, classNames?.base)}>
      <div className={clsx(styles.container, classNames?.container)}>
        <Button onClick={() => navigate('/posts')}>
          <Image src={logo} alt="logo" width={100} height={25} />
        </Button>
        <SearchField enabled={searchEnabled} />
        <div className={styles.actions}>
          {authed && user ? (
            <>
              <Button
                classNames={{
                  button: styles.user,
                }}
                onClick={() => navigate(`/user/${user.id}`)}
              >
                <Image
                  src={user.avatar}
                  alt={'user'}
                  width={30}
                  height={30}
                  fallbackSrc={avatar_default}
                />
              </Button>
              <Button
                classNames={{
                  base: styles.actionButtonBase,
                  button: clsx(styles.actionButton, styles.actionButton__login),
                }}
                onClick={() => {
                  dispatch(setAuthed(false))
                  dispatch(clearCurrentUser())
                  navigate('/posts', { replace: true })
                }}
              >
                Log Out
              </Button>
            </>
          ) : (
            <>
              <Button
                classNames={{
                  base: styles.actionButtonBase,
                  button: styles.actionButton,
                }}
                onClick={() => {
                  dispatch(setLogin(false))
                  navigate('/auth')
                }}
              >
                Sign Up
              </Button>
              <Button
                classNames={{
                  base: styles.actionButtonBase,
                  button: clsx(styles.actionButton, styles.actionButton__login),
                }}
                onClick={() => {
                  dispatch(setLogin(true))
                  navigate('/auth')
                }}
              >
                Log In
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
