'use client'

import { LayoutDashboard, Search, Workflow, Calculator } from 'lucide-react'
import { motion } from 'framer-motion'

type Page = 'matching' | 'explorer' | 'pipeline' | 'calculator'

interface NavigationProps {
  currentPage: Page
  onPageChange: (page: Page) => void
}

const navItems = [
  { id: 'matching' as Page, label: '매칭 대시보드', icon: LayoutDashboard },
  { id: 'explorer' as Page, label: '프로필 탐색', icon: Search },
  { id: 'pipeline' as Page, label: '협업 관리', icon: Workflow },
  { id: 'calculator' as Page, label: '수익 배분', icon: Calculator },
]

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  return (
    <nav className="border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-2xl font-semibold text-charcoal">
            세대잇다
          </h1>
          <div className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 text-sm transition-colors ${
                    isActive ? 'text-indigo' : 'text-gray-600 hover:text-charcoal'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}


