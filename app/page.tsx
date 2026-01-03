'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import MatchingDashboard from '@/components/MatchingDashboard'
import ProfileExplorer from '@/components/ProfileExplorer'
import CollaborationPipeline from '@/components/CollaborationPipeline'
import RevenueShareCalculator from '@/components/RevenueShareCalculator'
import { motion, AnimatePresence } from 'framer-motion'

type Page = 'matching' | 'explorer' | 'pipeline' | 'calculator'

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>('matching')

  const pages = {
    matching: <MatchingDashboard />,
    explorer: <ProfileExplorer />,
    pipeline: <CollaborationPipeline />,
    calculator: <RevenueShareCalculator />,
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fade-in"
        >
          {pages[currentPage]}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}


