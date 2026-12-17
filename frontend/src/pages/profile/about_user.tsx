import { Image } from '../../components/common/image/image'
import styles from './about_user.module.scss'
import avatar_default from '../../assets/avatar_default.png'
import { useDispatch, useSelector } from 'react-redux'
import { edit, selectUser } from '../../components/store/user_slice'
import { Button } from '../../components/common/button/button'
import { Input } from '../../components/common/input/input'
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import type { AboutUserValues } from '../../types/user'

const ABOUT_MAX_LENGTH = 1000

export function AboutUser() {
  const user = useSelector(selectUser)
  const dispatch = useDispatch()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [, setAvatarFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [updated, setUpdated] = useState<boolean>(false)
  const [inputValues, setInputvalues] = useState<Partial<AboutUserValues>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    setAvatarFile(file)
    setPreview(URL.createObjectURL(file))
    setUpdated(true)
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    if (!user) {
      return
    }

    const { name, value } = event.target

    setInputvalues((prev) => ({
      ...prev,
      [name]: value,
      id: user.id,
      avatar: user.avatar,
    }))

    setUpdated(true)
  }

  function handleSave() {
    if (!user) {
      return
    }

    const newErrors: Record<string, string> = {}

    if (
      inputValues.username &&
      (inputValues.username.length < 3 || inputValues.username.length > 10)
    ) {
      newErrors.username = 'Minimum 3 characters and Maximum 10 characters'
    }

    if (inputValues.password && inputValues.password.length < 8) {
      newErrors.password = 'Minimum 8 characters'
    }

    if (inputValues.password && inputValues.password.length > 64) {
      newErrors.password = 'Password is too long'
    }

    if (inputValues.password !== inputValues.repeatPassword) {
      newErrors.repeatPassword = 'Passwords do not match'
    }

    if (inputValues.email && inputValues.email.length > 254) {
      newErrors.email = 'Email is too long'
    } else if (
      inputValues.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputValues.email)
    ) {
      newErrors.email = 'Invalid email address'
    }

    if (inputValues.about && inputValues.about.length > 1000) {
      newErrors.repeatPassword = 'About is too long'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    setUpdated(false)
    // setAvatarFile(null)
    // setPreview(null)
    dispatch(edit(user))
  }

  if (!user) {
    return
  }

  return (
    <div className={styles.base}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Edit Profile</h2>
          <h4 className={styles.headerAbout}>
            Update your profile information and how you appear on Reddit
          </h4>
        </div>

        <div className={styles.content}>
          <div className={styles.avatar}>
            <Image
              classNames={{ base: styles.image }}
              src={preview ?? user?.avatar}
              alt={'user'}
              width={30}
              height={30}
              fallbackSrc={avatar_default}
            />
            <Button
              classNames={{ base: styles.buttonBase, button: styles.button }}
              onClick={() => fileInputRef.current?.click()}
            >
              Upload image
            </Button>
            <Input
              name="upload image"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleUpload}
              hidden
            />
          </div>

          <div className={styles.username}>
            <div className={styles.usernameTitle}>Username</div>
            <div className={styles.valueWithError}>
              <Input
                onChange={handleChange}
                value={inputValues.username ?? user.name}
                classNames={{
                  base: styles.usernameInputBase,
                  input: clsx(
                    styles.usernameInput,
                    errors['username'] && styles.usernameInput__invalid,
                  ),
                }}
                name={'username'}
              />
              <div
                className={clsx(
                  styles.error,
                  errors['username'] && styles.error__visible,
                )}
              >
                {errors['username']}
              </div>
            </div>
          </div>
          <div className={styles.email}>
            <div className={styles.emailTitle}>Email</div>
            <div className={styles.valueWithError}>
              <Input
                type="email"
                onChange={handleChange}
                value={inputValues.email ?? user.email}
                classNames={{
                  base: styles.emailBase,
                  input: clsx(
                    styles.emailInput,
                    errors['email'] && styles.emailInput__invalid,
                  ),
                }}
                name={'email'}
              />
              <div
                className={clsx(
                  styles.error,
                  errors['email'] && styles.error__visible,
                )}
              >
                {errors['email']}
              </div>
            </div>
          </div>
          <div className={styles.password}>
            <div className={styles.passwordTitle}>Password</div>
            <div className={styles.valueWithError}>
              <Input
                minLength={8}
                type="password"
                autoComplete="new-password"
                onChange={handleChange}
                value={inputValues.password ?? ''}
                classNames={{
                  base: styles.passwordBase,
                  input: clsx(
                    styles.passwordInput,
                    errors['password'] && styles.passwordInput__invalid,
                  ),
                }}
                name={'password'}
              />
              <div
                className={clsx(
                  styles.error,
                  errors['password'] && styles.error__visible,
                )}
              >
                {errors['password']}
              </div>
            </div>
          </div>
          <div className={styles.password}>
            <div className={styles.passwordTitle}>Repeat new password</div>
            <div className={styles.valueWithError}>
              <Input
                minLength={8}
                type="password"
                autoComplete="new-password"
                onChange={handleChange}
                value={inputValues.repeatPassword ?? ''}
                classNames={{
                  base: styles.passwordBase,
                  input: clsx(
                    styles.passwordInput,
                    errors['repeatPassword'] && styles.passwordInput__invalid,
                  ),
                }}
                name={'repeatPassword'}
              />
              <div
                className={clsx(
                  styles.error,
                  errors['repeatPassword'] && styles.error__visible,
                )}
              >
                {errors['repeatPassword']}
              </div>
            </div>
          </div>
          <div className={styles.about}>
            <div className={styles.valueWithError}>
              <textarea
                className={clsx(
                  styles.aboutInput,
                  errors['about'] && styles.aboutInput__invalid,
                )}
                name="about"
                rows={5}
                cols={33}
                onChange={handleChange}
                value={inputValues.about ?? user.about}
              />
              <div className={styles.counter}>
                {inputValues.about?.length ?? user.about?.length}/
                {ABOUT_MAX_LENGTH}
              </div>

              <div
                className={clsx(
                  styles.error,
                  !errors['about'] && styles.error__visible,
                )}
              >
                {errors['about']}
              </div>
            </div>
          </div>
        </div>

        <div className={clsx(styles.footer, updated && styles.footer__visible)}>
          <Button
            classNames={{
              base: styles.actionButtonBase,
              button: clsx(styles.actionButton, styles.actionButton__save),
            }}
            onClick={handleSave}
          >
            Save changes
          </Button>
          <Button
            classNames={{
              base: styles.actionButtonBase,
              button: styles.actionButton,
            }}
            onClick={() => {
              setAvatarFile(null)
              setPreview(null)
              setUpdated(false)
              setErrors({})
              setInputvalues({})
            }}
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  )
}
