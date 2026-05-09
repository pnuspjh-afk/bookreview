export type BookStatus = 'want' | 'reading' | 'finished'

export interface Book {
  id: string
  title: string
  author: string
  coverUrl: string
  genre: string
  status: BookStatus
  rating: number // 0–5
  startDate: string
  finishDate: string
  memo: string
  createdAt: string
}

export type View = 'dashboard' | 'books' | 'add' | 'edit' | 'detail'

export const GENRES = [
  'All',
  'Fiction',
  'Non-Fiction',
  'Tech',
  'Self-Help',
  'Science',
  'History',
  'Biography',
  'Essay',
  'Poetry',
  'Other',
] as const

export type Genre = (typeof GENRES)[number]
