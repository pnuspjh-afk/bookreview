'use client'

import { Book } from '@/lib/types'
import { StatusBadge } from '@/components/status-badge'
import { StarRating } from '@/components/star-rating'
import { ChevronLeft, Pencil, Trash2, Calendar, BookOpen } from 'lucide-react'

interface BookDetailViewProps {
  book: Book
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onBack: () => void
}

export function BookDetailView({ book, onEdit, onDelete, onBack }: BookDetailViewProps) {
  const handleDelete = () => {
    if (confirm(`"${book.title}"을 삭제할까요?`)) {
      onDelete(book.id)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        뒤로 가기
      </button>

      {/* Main card */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {/* Top hero */}
        <div className="flex gap-6 p-6">
          {/* Cover */}
          <div className="flex-shrink-0 w-28 h-40 md:w-36 md:h-52 rounded-xl overflow-hidden bg-muted shadow-lg">
            {book.coverUrl ? (
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover"
                crossOrigin="anonymous"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-muted-foreground/40" />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 flex flex-col gap-3">
            <div>
              <StatusBadge status={book.status} />
              <h1 className="font-serif text-2xl font-semibold text-foreground mt-2 leading-snug text-balance">
                {book.title}
              </h1>
              <p className="text-muted-foreground mt-1">{book.author}</p>
            </div>

            {book.rating > 0 && (
              <div className="flex items-center gap-2">
                <StarRating value={book.rating} readonly size="md" />
                <span className="text-sm font-semibold text-primary">{book.rating}.0</span>
              </div>
            )}

            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
              {book.genre && (
                <span className="bg-secondary px-2 py-1 rounded-full">{book.genre}</span>
              )}
              {book.startDate && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  시작: {book.startDate}
                </span>
              )}
              {book.finishDate && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  완독: {book.finishDate}
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 mt-auto">
              <button
                onClick={() => onEdit(book.id)}
                className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-foreground"
              >
                <Pencil className="w-3.5 h-3.5" />
                수정
              </button>
              <button
                onClick={handleDelete}
                className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg border border-destructive/30 hover:bg-destructive/10 transition-colors text-destructive"
              >
                <Trash2 className="w-3.5 h-3.5" />
                삭제
              </button>
            </div>
          </div>
        </div>

        {/* Memo */}
        {book.memo && (
          <div className="border-t border-border px-6 py-5">
            <h2 className="font-serif text-base font-semibold text-foreground mb-3">
              나의 메모
            </h2>
            <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
              {book.memo}
            </p>
          </div>
        )}

        {/* Empty memo state */}
        {!book.memo && (
          <div className="border-t border-border px-6 py-5">
            <p className="text-sm text-muted-foreground italic">아직 메모가 없어요.</p>
            <button
              onClick={() => onEdit(book.id)}
              className="text-sm text-primary hover:underline mt-1 font-medium"
            >
              메모 추가하기 →
            </button>
          </div>
        )}
      </div>

      {/* Meta */}
      <p className="text-xs text-muted-foreground text-center">
        {book.createdAt}에 추가됨
      </p>
    </div>
  )
}
