import clsx from 'clsx'
import styles from './input.module.scss'

export type InputProps = {
  value?: string
  name: string
  type?: string
  disabled?: boolean
  counter?: boolean
  hidden?: boolean
  maxLength?: number
  minLength?: number
  placeholder?: string
  autoComplete?: React.InputHTMLAttributes<HTMLInputElement>['autoComplete']
  onChange?: React.ChangeEventHandler<HTMLInputElement>
  ref?: React.Ref<HTMLInputElement>
  accept?: string
  classNames?: {
    base?: string
    input?: string
    counter?: string
  }
}

export function Input({
  value,
  name,
  type,
  ref,
  maxLength,
  minLength,
  autoComplete,
  accept,
  counter,
  hidden = false,
  disabled = false,
  placeholder,
  onChange,
  classNames,
}: InputProps) {
  return (
    <div className={clsx(styles.base, classNames?.base)}>
      <input
        autoComplete={autoComplete}
        maxLength={maxLength}
        minLength={minLength}
        hidden={hidden}
        accept={accept}
        ref={ref}
        value={value}
        onChange={onChange}
        id={name}
        name={name}
        type={type}
        disabled={disabled}
        placeholder={placeholder}
        className={clsx(styles.input, classNames?.input)}
      />
      {counter && maxLength && (
        <div className={clsx(styles.counter, classNames?.counter)}>
          {value?.length ?? 0}/{maxLength}
        </div>
      )}
    </div>
  )
}
