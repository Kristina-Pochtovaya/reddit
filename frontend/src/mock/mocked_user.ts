import type { User } from '../types/user'

export const users: User[] = [
  {
    id: crypto.randomUUID(),
    name: 'Kristina',
    avatar: 'https://img.icons8.com/?size=100&id=71209&format=png&color=000000',
    password: '12345Kristina',
    email: 'kris@test.com',
    about: 'Like coding',
    city: 'Vilnius',
    country: 'Lithuania',
  },
  {
    id: crypto.randomUUID(),
    name: 'Alex',
    avatar:
      'https://img.icons8.com/?size=100&id=pP7nonIcASpl&format=png&color=000000',
    password: '12345Alex',
    email: 'alex@test.com',
    about: 'Like cooking',
    city: 'Belarus',
    country: 'Minsk',
  },
  {
    id: crypto.randomUUID(),
    name: 'John',
    avatar:
      'https://img.icons8.com/?size=100&id=mpY8vOlN9XkM&format=png&color=000000',
    password: '12345John',
    email: 'john@test.com',
    about: 'Like cats',
    city: 'Warsaw',
    country: 'Poland',
  },
  {
    id: crypto.randomUUID(),
    name: 'emilys',
    avatar:
      'https://img.icons8.com/?size=100&id=gxDo9YXCsacn&format=png&color=000000',
    password: 'emilyspass',
    email: 'emilys@test.com',
    about: 'Like coding',
    city: 'Vilnius',
    country: 'Lithuania',
  },
]
