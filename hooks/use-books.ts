'use client'

import { useState, useCallback, useEffect } from 'react'
import { Book } from '@/lib/types'
import { supabase } from '@/lib/supabase'

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Map Supabase data to Frontend type
  const mapBook = (dbBook: any): Book => ({
    id: dbBook.id,
    title: dbBook.title,
    author: dbBook.author,
    coverUrl: dbBook.cover_url,
    genre: dbBook.genre,
    status: dbBook.status,
    rating: dbBook.rating,
    startDate: dbBook.start_date,
    finishDate: dbBook.finish_date,
    memo: dbBook.memo,
    createdAt: dbBook.created_at,
  })

  // Fetch books from Supabase
  const fetchBooks = useCallback(async () => {
    try {
      setIsLoading(true)
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      
      setBooks((data || []).map(mapBook))
    } catch (error) {
      console.error('Error fetching books:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchBooks()
  }, [fetchBooks])

  const addBook = useCallback(async (bookData: Omit<Book, 'id' | 'createdAt'>) => {
    try {
      const { data, error } = await supabase
        .from('books')
        .insert([
          {
            title: bookData.title,
            author: bookData.author,
            cover_url: bookData.coverUrl,
            genre: bookData.genre,
            status: bookData.status,
            rating: bookData.rating,
            start_date: bookData.startDate,
            finish_date: bookData.finishDate,
            memo: bookData.memo,
          }
        ])
        .select()

      if (error) throw error
      
      const newBook = mapBook(data[0])
      setBooks((prev) => [newBook, ...prev])
      return newBook
    } catch (error) {
      console.error('Error adding book:', error)
      throw error
    }
  }, [])

  const updateBook = useCallback(async (id: string, updates: Partial<Omit<Book, 'id' | 'createdAt'>>) => {
    try {
      const dbUpdates: any = {}
      if (updates.title !== undefined) dbUpdates.title = updates.title
      if (updates.author !== undefined) dbUpdates.author = updates.author
      if (updates.coverUrl !== undefined) dbUpdates.cover_url = updates.coverUrl
      if (updates.genre !== undefined) dbUpdates.genre = updates.genre
      if (updates.status !== undefined) dbUpdates.status = updates.status
      if (updates.rating !== undefined) dbUpdates.rating = updates.rating
      if (updates.startDate !== undefined) dbUpdates.start_date = updates.startDate
      if (updates.finishDate !== undefined) dbUpdates.finish_date = updates.finishDate
      if (updates.memo !== undefined) dbUpdates.memo = updates.memo

      const { error } = await supabase
        .from('books')
        .update(dbUpdates)
        .eq('id', id)

      if (error) throw error
      
      setBooks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, ...updates } : b))
      )
    } catch (error) {
      console.error('Error updating book:', error)
      throw error
    }
  }, [])

  const deleteBook = useCallback(async (id: string) => {
    try {
      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      setBooks((prev) => prev.filter((b) => b.id !== id))
    } catch (error) {
      console.error('Error deleting book:', error)
      throw error
    }
  }, [])

  const getBook = useCallback(
    (id: string) => books.find((b) => b.id === id),
    [books]
  )

  return { books, isLoading, addBook, updateBook, deleteBook, getBook, refresh: fetchBooks }
}
