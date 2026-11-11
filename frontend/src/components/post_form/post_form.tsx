import clsx from 'clsx'
import { contentTypes, modeTypes } from '../../types/post'
import { Divider } from '../common/divider/divider'
import styles from './post_form.module.scss'
import AssignmentIcon from '@mui/icons-material/Assignment'
import LinkIcon from '@mui/icons-material/Link'
import PhotoIcon from '@mui/icons-material/Photo'
import { Input } from '../common/input/input'
import { useEffect, useRef, useState } from 'react'
import { Button } from '../common/button/button'
import { Image } from '../common/image/image'
import content_default from '../../assets/content_default.png'
import DeleteForeverIcon from '@mui/icons-material/DeleteForever'
import { add, edit, selectPost } from '../store/post_slice'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'

const CONTENT_MAX_LENGTH = 1000

type PostForm = {
  title: string
  data?: string
}

export type PostFormProps = {
  mode: keyof typeof modeTypes
}

export function PostForm({ mode }: PostFormProps) {
  const dispatch = useDispatch()
  // const navigate = useNavigate()
  const [inputValues, setInputvalues] = useState<Partial<PostForm>>({})
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [, setContentFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [updated, setUpdated] = useState<boolean>(false)
  const [file, setFile] = useState<File | null>()
  const post = useSelector(selectPost)
  const [dataType, setDataType] = useState<keyof typeof contentTypes>(
    post?.content.type ?? 'text',
  )

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0]

    setFile(selectedFile)

    if (!selectedFile) {
      return
    }

    setContentFile(selectedFile)
    setPreview(URL.createObjectURL(selectedFile))
    setUpdated(true)

    event.target.value = ''
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target

    setInputvalues((prev) => ({
      ...prev,
      [name]: value,
    }))

    setUpdated(true)
  }

  function handleSave() {
    if (mode === 'edit') {
      dispatch(edit({ id: post?.id, inputValues }))
    } else {
      dispatch(add(post))
    }

    setUpdated(false)
    // navigate('/') //TO-DO uncomment after adding backend
  }

  function handleRemove() {
    setFile(null)
    setPreview(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className={styles.base}>
      <div className={styles.header}>
        <h1>{mode === 'create' ? 'Create Post' : 'Edit Post'}</h1>
        <h2 className={styles.headerAbout}>
          {mode === 'create'
            ? 'Share your thoughts, ideas or anything interesting with the community'
            : 'Update your post and save changes'}
        </h2>
      </div>
      <div className={styles.content}>
        <div className={styles.type}>
          <Button
            classNames={{
              base: clsx(
                styles.typeBase,
                styles.typeBase__text,
                dataType === 'text' && styles.typeBase__selected,
              ),
              button: styles.typeButton,
            }}
            onClick={() => {
              setDataType('text')
              setUpdated(false)
              setInputvalues({})
            }}
          >
            <AssignmentIcon className={styles.typeIcon} />
            Text
            <Divider className={styles.divider} />
          </Button>

          <Button
            classNames={{
              base: clsx(
                styles.typeBase,
                styles.typeBase__link,
                dataType === 'link' && styles.typeBase__selected,
              ),
              button: styles.typeButton,
            }}
            onClick={() => {
              setDataType('link')
              setUpdated(false)
              setInputvalues({})
            }}
          >
            <LinkIcon
              className={clsx(styles.typeIcon, styles.typeIcon__link)}
            />
            Link
            <Divider className={styles.divider} />
          </Button>

          <Button
            classNames={{
              base: clsx(
                styles.typeBase,
                styles.typeBase__image,
                dataType === 'image' && styles.typeBase__selected,
              ),
              button: styles.typeButton,
            }}
            onClick={() => {
              setDataType('image')
              setUpdated(false)
              setInputvalues({})
            }}
          >
            <PhotoIcon className={styles.typeIcon} />
            Image
          </Button>
        </div>

        <div className={styles.data}>
          <div className={styles.title}>
            <h3>Title</h3>
            <Input
              name={'title'}
              counter
              maxLength={100}
              value={
                post && mode === 'edit'
                  ? (inputValues.title ?? post.title)
                  : (inputValues.title ?? '')
              }
              placeholder="What is your post about?"
              classNames={{
                base: styles.titleInputBase,
                input: styles.titleInput,
              }}
              onChange={handleChange}
            />
          </div>

          <div className={styles.dataWrapper}>
            {(() => {
              switch (dataType) {
                case 'link': {
                  return (
                    <>
                      <h3>Url</h3>
                      <Input
                        classNames={{
                          base: styles.urlInputBase,
                          input: styles.urlInput,
                        }}
                        name="data"
                        maxLength={1000}
                        onChange={handleChange}
                        value={
                          post &&
                          mode === 'edit' &&
                          post.content.type === 'link'
                            ? (inputValues.data ?? post.content.data)
                            : (inputValues.data ?? '')
                        }
                        placeholder="https://example.com"
                      />
                    </>
                  )
                }
                case 'image': {
                  return (
                    <>
                      <h3>Image</h3>

                      <div className={styles.imageWrapper}>
                        {preview ? (
                          <div className={styles.preview}>
                            <Image
                              classNames={{ image: styles.imagePreview }}
                              width={300}
                              height={300}
                              src={preview}
                              alt="Post preview"
                            />

                            <div className={styles.details}>
                              <div className={styles.fileName}>
                                {file?.name}
                              </div>
                              <div className={styles.fileSize}>
                                {file && (file.size / 1024 / 1024).toFixed(2)}{' '}
                                MB
                              </div>

                              <div className={styles.actionsImage}>
                                <Button
                                  classNames={{
                                    base: styles.actionsImageButtonBase,
                                    button: styles.actionsImageButton,
                                  }}
                                  onClick={() => fileInputRef.current?.click()}
                                >
                                  Change image
                                </Button>

                                <Button
                                  classNames={{
                                    base: styles.actionsImageButtonBase,
                                    button: clsx(
                                      styles.actionsImageButton,
                                      styles.actionsImageButton__remove,
                                    ),
                                  }}
                                  onClick={handleRemove}
                                >
                                  <DeleteForeverIcon
                                    className={styles.remove}
                                  />
                                  Remove
                                </Button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            <Image
                              classNames={{
                                image: styles.image,
                              }}
                              src={
                                post &&
                                mode === 'edit' &&
                                post.content.type === 'image'
                                  ? (inputValues.data ?? post.content.data)
                                  : (inputValues.data ?? content_default)
                              }
                              alt={'content'}
                              width={270}
                              height={200}
                            />

                            <h3>Select an image</h3>
                            <div className={styles.comment}>
                              Choose a file from your computer
                            </div>
                            <Button
                              classNames={{
                                base: styles.selectButtonBase,
                                button: styles.selectButton,
                              }}
                              onClick={() => fileInputRef.current?.click()}
                            >
                              Select image
                            </Button>
                          </>
                        )}
                        <Input
                          name="upload image"
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleUpload}
                          hidden
                        />
                      </div>
                    </>
                  )
                }
                default:
                  return (
                    <>
                      <h3>Content</h3>
                      <textarea
                        className={styles.contentInput}
                        name="data"
                        rows={5}
                        cols={33}
                        maxLength={1000}
                        onChange={handleChange}
                        value={
                          post &&
                          mode === 'edit' &&
                          post.content.type === 'text'
                            ? (inputValues.data ?? post.content.data)
                            : (inputValues.data ?? '')
                        }
                        placeholder="Share your thoughts..."
                      />
                      <div className={styles.counter}>
                        {inputValues.data?.length ?? 0}/{CONTENT_MAX_LENGTH}
                      </div>
                    </>
                  )
              }
            })()}
          </div>
        </div>
      </div>

      <div className={clsx(styles.footer, updated && styles.footer__visible)}>
        <Button
          classNames={{
            base: styles.actionsButtonBase,
            button: styles.actionsButton,
          }}
          onClick={() => {
            setContentFile(null)
            setUpdated(false)
            setInputvalues({})
            setFile(null)
            setPreview(null)

            if (fileInputRef.current) {
              fileInputRef.current.value = ''
            }
          }}
        >
          Cancel
        </Button>

        <Button
          classNames={{
            base: styles.actionsButtonBase,
            button: clsx(styles.actionsButton, styles.actionsButton__save),
          }}
          onClick={handleSave} //*T0-DO create real save chnages not remove on backend
        >
          Save Changes
        </Button>
      </div>
    </div>
  )
}
