'use client'

import { Book } from '@/lib/types'
import { StatusBadge } from './status-badge'
import { StarRating } from './star-rating'
import { Pencil, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BookCardProps {
  book: Book
  onView: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  view?: 'grid' | 'list'
}

export function BookCard({ book, onView, onEdit, onDelete, view = 'grid' }: BookCardProps) {
  if (view === 'list') {
    return (
      <div
        className="group flex items-center gap-4 bg-card rounded-xl border border-border p-3 hover:shadow-md transition-shadow cursor-pointer"
        onClick={() => onView(book.id)}
      >
        {/* Cover */}
        <div className="flex-shrink-0 w-12 h-16 rounded-lg overflow-hidden bg-muted">
          {book.coverUrl ? (
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
              No Cover
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-serif font-semibold text-foreground truncate text-sm leading-snug">
            {book.title}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 truncate">{book.author}</p>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <StatusBadge status={book.status} size="sm" />
            {book.rating > 0 && <StarRating value={book.rating} readonly size="sm" />}
          </div>
        </div>

        {/* Genre */}
        <span className="hidden sm:block text-xs text-muted-foreground flex-shrink-0">
          {book.genre}
        </span>

        {/* Actions */}
        <div
          className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onEdit(book.id)}
            aria-label="수정"
            className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(book.id)}
            aria-label="삭제"
            className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className="group relative bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => onView(book.id)}
    >
      {/* Cover */}
      <div className="relative w-full aspect-[2/3] bg-muted overflow-hidden">
        {book.coverUrl ? (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            crossOrigin="anonymous"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
            No Cover
          </div>
        )}

        {/* Hover overlay with actions */}
        <div
          className="absolute inset-0 bg-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onEdit(book.id)}
            aria-label="수정"
            className="flex items-center gap-1.5 bg-card text-foreground text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-secondary transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
            수정
          </button>
          <button
            onClick={() => onDelete(book.id)}
            aria-label="삭제"
            className="flex items-center gap-1.5 bg-destructive text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-destructive/90 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            삭제
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="mb-1.5">
          <StatusBadge status={book.status} size="sm" />
        </div>
        <p className="font-serif font-semibold text-foreground text-sm leading-snug line-clamp-2">
          {book.title}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{book.author}</p>
        {book.rating > 0 && (
          <div className="mt-2">
            <StarRating value={book.rating} readonly size="sm" />
          </div>
        )}
      </div>
    </div>
  )
}
