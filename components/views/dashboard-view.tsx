'use client'

import { Book } from '@/lib/types'
import { StatusBadge } from '@/components/status-badge'
import { StarRating } from '@/components/star-rating'
import { BookOpen, BookMarked, CheckCircle, TrendingUp } from 'lucide-react'

interface DashboardViewProps {
  books: Book[]
  onViewBook: (id: string) => void
  onAddBook: () => void
}

export function DashboardView({ books, onViewBook, onAddBook }: DashboardViewProps) {
  const totalBooks = books.length
  const finished = books.filter((b) => b.status === 'finished')
  const reading = books.filter((b) => b.status === 'reading')
  const want = books.filter((b) => b.status === 'want')

  const avgRating =
    finished.filter((b) => b.rating > 0).length > 0
      ? (
          finished.filter((b) => b.rating > 0).reduce((sum, b) => sum + b.rating, 0) /
          finished.filter((b) => b.rating > 0).length
        ).toFixed(1)
      : '-'

  const recentBooks = [...books]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4)

  const stats = [
    {
      label: '전체 책',
      value: totalBooks,
      icon: BookOpen,
      color: 'text-primary',
      bg: 'bg-amber-50',
    },
    {
      label: '읽는 중',
      value: reading.length,
      icon: BookMarked,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: '완독',
      value: finished.length,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      label: '평균 별점',
      value: avgRating,
      icon: TrendingUp,
      color: 'text-primary',
      bg: 'bg-amber-50',
    },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-semibold text-foreground text-balance">
          안녕하세요, 독서가님 👋
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          오늘도 좋은 책과 함께하는 하루 되세요.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div
            key={label}
            className="bg-card rounded-xl border border-border p-4 flex flex-col gap-3"
          >
            <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center`}>
              <Icon className={`w-4.5 h-4.5 ${color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Currently Reading */}
      {reading.length > 0 && (
        <section>
          <h2 className="font-serif text-lg font-semibold text-foreground mb-3">지금 읽고 있어요</h2>
          <div className="space-y-3">
            {reading.map((book) => (
              <button
                key={book.id}
                onClick={() => onViewBook(book.id)}
                className="w-full flex items-center gap-4 bg-card rounded-xl border border-border p-3 hover:shadow-md transition-shadow text-left"
              >
                <div className="w-12 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  {book.coverUrl ? (
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      className="w-full h-full object-cover"
                      crossOrigin="anonymous"
                    />
                  ) : (
                    <div className="w-full h-full bg-muted" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif font-semibold text-foreground leading-snug truncate">
                    {book.title}
                  </p>
                  <p className="text-sm text-muted-foreground mt-0.5">{book.author}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <StatusBadge status={book.status} size="sm" />
                    {book.startDate && (
                      <span className="text-xs text-muted-foreground">
                        {book.startDate} 시작
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Recently Added */}
      <section>
        <h2 className="font-serif text-lg font-semibold text-foreground mb-3">최근 추가한 책</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {recentBooks.map((book) => (
            <button
              key={book.id}
              onClick={() => onViewBook(book.id)}
              className="group text-left bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="w-full aspect-[2/3] bg-muted overflow-hidden">
                {book.coverUrl ? (
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <div className="w-full h-full bg-muted" />
                )}
              </div>
              <div className="p-2.5">
                <p className="font-serif font-semibold text-xs text-foreground line-clamp-2 leading-snug">
                  {book.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">{book.author}</p>
                {book.rating > 0 && (
                  <div className="mt-1.5">
                    <StarRating value={book.rating} readonly size="sm" />
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Reading want */}
      {want.length > 0 && (
        <section>
          <h2 className="font-serif text-lg font-semibold text-foreground mb-3">
            읽고 싶은 책 ({want.length}권)
          </h2>
          <div className="flex flex-wrap gap-2">
            {want.map((book) => (
              <button
                key={book.id}
                onClick={() => onViewBook(book.id)}
                className="flex items-center gap-2 bg-card border border-border rounded-full pl-2 pr-3 py-1.5 hover:border-primary/50 hover:bg-amber-50 transition-colors text-sm"
              >
                <div className="w-6 h-6 rounded-full overflow-hidden bg-muted flex-shrink-0">
                  {book.coverUrl && (
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      className="w-full h-full object-cover"
                      crossOrigin="anonymous"
                    />
                  )}
                </div>
                <span className="font-serif text-xs font-medium text-foreground">{book.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {totalBooks === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <BookOpen className="w-14 h-14 text-muted-foreground/30 mb-4" />
          <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
            첫 번째 책을 추가해보세요
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            읽은 책, 읽고 있는 책, 읽고 싶은 책을 기록해보세요.
          </p>
          <button
            onClick={onAddBook}
            className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            책 추가하기
          </button>
        </div>
      )}
    </div>
  )
}
