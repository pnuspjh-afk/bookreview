'use client'

import { BookOpen, LayoutDashboard, Library, PlusCircle, X, Menu } from 'lucide-react'
import { View } from '@/lib/types'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface SidebarProps {
  currentView: View
  onNavigate: (view: View) => void
}

const navItems = [
  { view: 'dashboard' as View, label: '대시보드', icon: LayoutDashboard },
  { view: 'books' as View, label: '내 책들', icon: Library },
  { view: 'add' as View, label: '책 추가', icon: PlusCircle },
]

export function Sidebar({ currentView, onNavigate }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (view: View) => {
    onNavigate(view)
    setMobileOpen(false)
  }

  return (
    <>
      {/* Mobile top bar */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-sidebar border-b border-sidebar-border sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          <span className="font-serif font-semibold text-foreground text-lg">북노트</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="메뉴 열기"
          className="p-2 rounded-lg hover:bg-sidebar-accent transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 z-20 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-20 flex flex-col w-60 bg-sidebar border-r border-sidebar-border transition-transform duration-200',
          'md:relative md:translate-x-0 md:flex',
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="hidden md:flex items-center gap-2.5 px-6 py-6 border-b border-sidebar-border">
          <BookOpen className="w-6 h-6 text-primary" />
          <span className="font-serif font-semibold text-foreground text-xl">북노트</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 mt-12 md:mt-0">
          {navItems.map(({ view, label, icon: Icon }) => (
            <button
              key={view}
              onClick={() => handleNav(view)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                currentView === view || (view === 'add' && currentView === 'edit')
                  ? 'bg-primary text-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-sidebar-border">
          <p className="text-xs text-muted-foreground">나의 독서 기록</p>
        </div>
      </aside>
    </>
  )
}
