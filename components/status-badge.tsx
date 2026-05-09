import { BookStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: BookStatus
  size?: 'sm' | 'md'
}

const labels: Record<BookStatus, string> = {
  want: '읽고 싶어요',
  reading: '읽는 중',
  finished: '다 읽었어요',
}

const styles: Record<BookStatus, string> = {
  want: 'bg-muted text-muted-foreground border-border',
  reading: 'bg-blue-50 text-blue-700 border-blue-200',
  finished: 'bg-green-50 text-green-700 border-green-200',
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        styles[status]
      )}
    >
      {labels[status]}
    </span>
  )
}
