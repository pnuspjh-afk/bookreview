'use client'

import { useBooksContext } from '@/lib/books-context'

export function useBooks() {
  return useBooksContext()
}
