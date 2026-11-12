export type User = {
  id: string
  name: string
  avatar: string
  password: string
  city: string
  country: string
  about?: string
  email?: string
}

export type AboutUserValues = {
  id: string
  username: string
  password: string
  repeatPassword: string
  email: string
  about: string
  avatar: string
}
