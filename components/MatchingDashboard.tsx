'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Sparkles, CheckCircle2 } from 'lucide-react'

interface Match {
  id: string
  artisan: {
    name: string
    skill: string
    avatar: string
  }
  creator: {
    name: string
    specialty: string
    avatar: string
  }
  compatibility: number
}

const mockMatches: Match[] = [
  {
    id: '1',
    artisan: { name: '김칠기', skill: '나전칠기', avatar: '👨‍🎨' },
    creator: { name: '이브랜딩', specialty: '브랜딩 디자인', avatar: '👩‍💻' },
    compatibility: 92,
  },
  {
    id: '2',
    artisan: { name: '박매듭', skill: '전통 매듭', avatar: '👨‍🔧' },
    creator: { name: '최숏폼', specialty: '숏폼 콘텐츠', avatar: '👩‍🎬' },
    compatibility: 88,
  },
  {
    id: '3',
    artisan: { name: '정도예', skill: '한지 공예', avatar: '👨‍🎭' },
    creator: { name: '강포토', specialty: '제품 사진', avatar: '👩‍📷' },
    compatibility: 85,
  },
]

export default function MatchingDashboard() {
  const [isMatching, setIsMatching] = useState(false)
  const [matchedPair, setMatchedPair] = useState<Match | null>(null)
  const [showResult, setShowResult] = useState(false)

  const handleStartMatching = () => {
    setIsMatching(true)
    setShowResult(false)
    setMatchedPair(null)

    setTimeout(() => {
      const randomMatch = mockMatches[Math.floor(Math.random() * mockMatches.length)]
      setMatchedPair(randomMatch)
      setIsMatching(false)
      setShowResult(true)
    }, 3000)
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Summary Widgets */}
      <div className="mb-16 grid grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-indigo/10 p-3">
              <Users className="text-indigo" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">매칭 대기 중인 장인</p>
              <p className="font-serif text-3xl font-semibold text-charcoal">25명</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-indigo/10 p-3">
              <Sparkles className="text-indigo" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">매칭 대기 중인 크리에이터</p>
              <p className="font-serif text-3xl font-semibold text-charcoal">50명</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Matching Section */}
      <div className="mb-12">
        <h2 className="mb-8 font-serif text-3xl font-semibold text-charcoal">
          AI 추천 매칭
        </h2>

        <div className="mb-8 flex justify-center">
          <button
            onClick={handleStartMatching}
            disabled={isMatching}
            className="flex items-center gap-2 rounded-lg bg-indigo px-8 py-4 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {isMatching ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles size={20} />
                </motion.div>
                <span>매칭 중...</span>
              </>
            ) : (
              <>
                <Sparkles size={20} />
                <span>매칭 시작하기</span>
              </>
            )}
          </button>
        </div>

        {/* Matching Animation */}
        <AnimatePresence>
          {isMatching && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center gap-8 py-16"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl"
              >
                👨‍🎨
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-4xl"
              >
                ✨
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, -180, -360] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl"
              >
                👩‍💻
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Match Result */}
        <AnimatePresence>
          {showResult && matchedPair && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mx-auto max-w-2xl"
            >
              <div className="rounded-lg border border-gray-100 bg-white p-8 shadow-lg">
                <div className="mb-6 flex items-center justify-center gap-2">
                  <CheckCircle2 className="text-green-600" size={24} />
                  <span className="font-medium text-charcoal">매칭 성공!</span>
                </div>

                <div className="mb-6 flex items-center justify-center gap-8">
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-center"
                  >
                    <div className="mb-2 text-5xl">{matchedPair.artisan.avatar}</div>
                    <p className="font-medium text-charcoal">{matchedPair.artisan.name}</p>
                    <p className="text-sm text-gray-600">{matchedPair.artisan.skill}</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: 'spring' }}
                    className="text-3xl"
                  >
                    ✨
                  </motion.div>

                  <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-center"
                  >
                    <div className="mb-2 text-5xl">{matchedPair.creator.avatar}</div>
                    <p className="font-medium text-charcoal">{matchedPair.creator.name}</p>
                    <p className="text-sm text-gray-600">{matchedPair.creator.specialty}</p>
                  </motion.div>
                </div>

                <div className="rounded-lg bg-indigo/5 p-4 text-center">
                  <p className="text-sm text-gray-600">매칭 적합도</p>
                  <p className="font-serif text-4xl font-semibold text-indigo">
                    {matchedPair.compatibility}%
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Match Cards Grid */}
        {!isMatching && !showResult && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mockMatches.map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{match.artisan.avatar}</span>
                    <div>
                      <p className="font-medium text-charcoal">{match.artisan.name}</p>
                      <p className="text-xs text-gray-500">{match.artisan.skill}</p>
                    </div>
                  </div>
                  <div className="text-2xl">×</div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-medium text-charcoal">{match.creator.name}</p>
                      <p className="text-xs text-gray-500">{match.creator.specialty}</p>
                    </div>
                    <span className="text-2xl">{match.creator.avatar}</span>
                  </div>
                </div>
                <div className="rounded bg-indigo/5 p-3 text-center">
                  <p className="text-sm text-gray-600">적합도</p>
                  <p className="font-serif text-2xl font-semibold text-indigo">
                    {match.compatibility}%
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


