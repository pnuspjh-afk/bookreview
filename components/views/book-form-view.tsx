'use client'

import { useState } from 'react'
import { Book, BookStatus, GENRES } from '@/lib/types'
import { StarRating } from '@/components/star-rating'
import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BookFormViewProps {
  book?: Book
  onSubmit: (data: Omit<Book, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

const STATUS_OPTIONS: { value: BookStatus; label: string }[] = [
  { value: 'want', label: '읽고 싶어요' },
  { value: 'reading', label: '읽는 중' },
  { value: 'finished', label: '다 읽었어요' },
]

const EMPTY: Omit<Book, 'id' | 'createdAt'> = {
  title: '',
  author: '',
  coverUrl: '',
  genre: 'Fiction',
  status: 'want',
  rating: 0,
  startDate: '',
  finishDate: '',
  memo: '',
}

export function BookFormView({ book, onSubmit, onCancel }: BookFormViewProps) {
  const [form, setForm] = useState<Omit<Book, 'id' | 'createdAt'>>(
    book
      ? {
          title: book.title,
          author: book.author,
          coverUrl: book.coverUrl,
          genre: book.genre,
          status: book.status,
          rating: book.rating,
          startDate: book.startDate,
          finishDate: book.finishDate,
          memo: book.memo,
        }
      : EMPTY
  )
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({})

  const set = (key: keyof typeof form, value: string | number) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const validate = () => {
    const e: typeof errors = {}
    if (!form.title.trim()) e.title = '제목을 입력해주세요.'
    if (!form.author.trim()) e.author = '저자를 입력해주세요.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit(form)
  }

  const inputCls =
    'w-full px-3 py-2.5 bg-card border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring'

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onCancel}
          className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          aria-label="뒤로"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="font-serif text-2xl font-semibold text-foreground">
          {book ? '책 수정' : '책 추가'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-card rounded-xl border border-border p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              제목 <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              placeholder="책 제목을 입력하세요"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              className={cn(inputCls, errors.title && 'border-destructive')}
            />
            {errors.title && <p className="text-xs text-destructive mt-1">{errors.title}</p>}
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              저자 <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              placeholder="저자 이름을 입력하세요"
              value={form.author}
              onChange={(e) => set('author', e.target.value)}
              className={cn(inputCls, errors.author && 'border-destructive')}
            />
            {errors.author && <p className="text-xs text-destructive mt-1">{errors.author}</p>}
          </div>

          {/* Cover URL */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              표지 이미지 URL
            </label>
            <input
              type="url"
              placeholder="https://..."
              value={form.coverUrl}
              onChange={(e) => set('coverUrl', e.target.value)}
              className={inputCls}
            />
            {form.coverUrl && (
              <div className="mt-2 w-16 h-24 rounded-lg overflow-hidden border border-border">
                <img
                  src={form.coverUrl}
                  alt="표지 미리보기"
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                />
              </div>
            )}
          </div>

          {/* Genre & Status row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">장르</label>
              <select
                value={form.genre}
                onChange={(e) => set('genre', e.target.value)}
                className={inputCls}
              >
                {GENRES.filter((g) => g !== 'All').map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">상태</label>
              <select
                value={form.status}
                onChange={(e) => set('status', e.target.value as BookStatus)}
                className={inputCls}
              >
                {STATUS_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">시작일</label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => set('startDate', e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">완독일</label>
              <input
                type="date"
                value={form.finishDate}
                onChange={(e) => set('finishDate', e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">별점</label>
            <StarRating
              value={form.rating}
              onChange={(v) => set('rating', v)}
              size="lg"
            />
          </div>

          {/* Memo */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">메모</label>
            <textarea
              placeholder="이 책에 대한 생각, 인상적인 구절, 감상 등을 기록해보세요..."
              value={form.memo}
              onChange={(e) => set('memo', e.target.value)}
              rows={5}
              className={cn(inputCls, 'resize-none leading-relaxed')}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-lg text-sm font-medium border border-border text-foreground hover:bg-secondary transition-colors"
          >
            취소
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            {book ? '수정 완료' : '추가하기'}
          </button>
        </div>
      </form>
    </div>
  )
}
