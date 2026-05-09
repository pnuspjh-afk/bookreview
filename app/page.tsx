'use client'

import { useState } from 'react'
import { View, Book } from '@/lib/types'
import { useBooks } from '@/hooks/use-books'
import { Sidebar } from '@/components/sidebar'
import { DashboardView } from '@/components/views/dashboard-view'
import { BooksView } from '@/components/views/books-view'
import { BookFormView } from '@/components/views/book-form-view'
import { BookDetailView } from '@/components/views/book-detail-view'
import { Loader2 } from 'lucide-react'

export default function Page() {
  const { books, isLoading, addBook, updateBook, deleteBook, getBook } = useBooks()
  const [view, setView] = useState<View>('dashboard')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleViewBook = (id: string) => {
    setSelectedId(id)
    setView('detail')
  }

  const handleEditBook = (id: string) => {
    setSelectedId(id)
    setView('edit')
  }

  const handleDeleteBook = async (id: string) => {
    try {
      await deleteBook(id)
      setView('books')
      setSelectedId(null)
    } catch (error) {
      console.error('Failed to delete book:', error)
    }
  }

  const handleAddSubmit = async (data: Omit<Book, 'id' | 'createdAt'>) => {
    try {
      const newBook = await addBook(data)
      if (newBook) {
        setSelectedId(newBook.id)
        setView('detail')
      }
    } catch (error) {
      console.error('Failed to add book:', error)
    }
  }

  const handleEditSubmit = async (data: Omit<Book, 'id' | 'createdAt'>) => {
    if (selectedId) {
      try {
        await updateBook(selectedId, data)
        setView('detail')
      } catch (error) {
        console.error('Failed to update book:', error)
      }
    }
  }

  const handleCancel = () => {
    if (view === 'add') {
      setView('books')
    } else if (view === 'edit') {
      setView('detail')
    } else {
      setView('dashboard')
    }
  }

  const selectedBook = selectedId ? getBook(selectedId) : undefined

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar currentView={view} onNavigate={setView} />

      {/* Main content */}
      <main className="flex-1 min-w-0 p-4 md:p-8 pt-0 md:pt-8 overflow-y-auto">
        <div className="pt-4 md:pt-0">
          {isLoading && view === 'dashboard' && books.length === 0 ? (
            <div className="flex h-[80vh] items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <>
              {view === 'dashboard' && (
                <DashboardView
                  books={books}
                  onViewBook={handleViewBook}
                  onAddBook={() => setView('add')}
                />
              )}

              {view === 'books' && (
                <BooksView
                  books={books}
                  onView={handleViewBook}
                  onEdit={handleEditBook}
                  onDelete={handleDeleteBook}
                  onAdd={() => setView('add')}
                />
              )}

              {view === 'add' && (
                <BookFormView
                  onSubmit={handleAddSubmit}
                  onCancel={handleCancel}
                />
              )}

              {view === 'edit' && selectedBook && (
                <BookFormView
                  book={selectedBook}
                  onSubmit={handleEditSubmit}
                  onCancel={handleCancel}
                />
              )}

              {view === 'detail' && selectedBook && (
                <BookDetailView
                  book={selectedBook}
                  onEdit={handleEditBook}
                  onDelete={handleDeleteBook}
                  onBack={() => setView('books')}
                />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  )
}
