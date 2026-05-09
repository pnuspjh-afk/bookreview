'use client'

import { useState, useMemo } from 'react'
import { Book, BookStatus, GENRES, Genre } from '@/lib/types'
import { BookCard } from '@/components/book-card'
import { Search, LayoutGrid, List, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BooksViewProps {
  books: Book[]
  onView: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onAdd: () => void
}

const STATUS_FILTERS: { value: BookStatus | 'all'; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'reading', label: '읽는 중' },
  { value: 'finished', label: '완독' },
  { value: 'want', label: '읽고 싶어요' },
]

export function BooksView({ books, onView, onEdit, onDelete, onAdd }: BooksViewProps) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<BookStatus | 'all'>('all')
  const [genreFilter, setGenreFilter] = useState<Genre>('All')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filtered = useMemo(() => {
    return books.filter((b) => {
      const matchSearch =
        !search ||
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === 'all' || b.status === statusFilter
      const matchGenre = genreFilter === 'All' || b.genre === genreFilter
      return matchSearch && matchStatus && matchGenre
    })
  }, [books, search, statusFilter, genreFilter])

  const genresInUse = useMemo(() => {
    const used = new Set(books.map((b) => b.genre))
    return GENRES.filter((g) => g === 'All' || used.has(g))
  }, [books])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl font-semibold text-foreground">내 책들</h1>
        <button
          onClick={onAdd}
          className="bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
        >
          + 책 추가
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="제목 또는 저자로 검색..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Filters row */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {/* Status filter */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {STATUS_FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setStatusFilter(value)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                statusFilter === value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            aria-label="그리드 뷰"
            className={cn(
              'p-1.5 rounded-md transition-colors',
              viewMode === 'grid' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            aria-label="리스트 뷰"
            className={cn(
              'p-1.5 rounded-md transition-colors',
              viewMode === 'list' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Genre filter */}
      <div className="flex gap-2 flex-wrap">
        {genresInUse.map((genre) => (
          <button
            key={genre}
            onClick={() => setGenreFilter(genre as Genre)}
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium border transition-colors',
              genreFilter === genre
                ? 'border-primary bg-amber-50 text-primary'
                : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
            )}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-xs text-muted-foreground">
        {filtered.length}권의 책
      </p>

      {/* Books */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <BookOpen className="w-12 h-12 text-muted-foreground/30 mb-3" />
          <p className="text-muted-foreground text-sm">검색 결과가 없어요.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              view="grid"
            />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              view="list"
            />
          ))}
        </div>
      )}
    </div>
  )
}
