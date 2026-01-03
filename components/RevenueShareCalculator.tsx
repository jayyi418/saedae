'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, Users, Sparkles } from 'lucide-react'

const DEFAULT_SHARES = {
  platform: 15,
  artisan: 50,
  creator: 35,
}

export default function RevenueShareCalculator() {
  const [revenue, setRevenue] = useState(1000000)
  const [shares, setShares] = useState(DEFAULT_SHARES)

  const calculateShare = (percentage: number) => {
    return Math.floor((revenue * percentage) / 100)
  }

  const platformShare = calculateShare(shares.platform)
  const artisanShare = calculateShare(shares.artisan)
  const creatorShare = calculateShare(shares.creator)

  const totalShare = platformShare + artisanShare + creatorShare
  const difference = revenue - totalShare

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h2 className="mb-12 font-serif text-3xl font-semibold text-charcoal">
        수익 배분 시뮬레이터
      </h2>

      {/* Revenue Input */}
      <div className="mb-12 rounded-lg border border-gray-100 bg-white p-8 shadow-sm">
        <label className="mb-4 block text-sm font-medium text-gray-700">
          판매 수익 (원)
        </label>
        <div className="relative">
          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="number"
            value={revenue}
            onChange={(e) => setRevenue(Number(e.target.value))}
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-4 pl-12 text-lg focus:border-indigo focus:outline-none"
            placeholder="수익 금액을 입력하세요"
          />
        </div>
        <p className="mt-2 text-sm text-gray-500">
          총 수익: {revenue.toLocaleString()}원
        </p>
      </div>

      {/* Share Distribution */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Platform Share */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-full bg-indigo/10 p-3">
              <TrendingUp className="text-indigo" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">플랫폼</p>
              <p className="font-serif text-2xl font-semibold text-charcoal">
                {shares.platform}%
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-indigo/5 p-4">
            <p className="text-sm text-gray-600">배분 금액</p>
            <p className="font-serif text-3xl font-semibold text-indigo">
              {platformShare.toLocaleString()}원
            </p>
          </div>
          <div className="mt-4">
            <input
              type="range"
              min="0"
              max="100"
              value={shares.platform}
              onChange={(e) => {
                const newValue = Number(e.target.value)
                const remaining = 100 - newValue
                const artisanRatio = shares.artisan / (shares.artisan + shares.creator)
                const creatorRatio = shares.creator / (shares.artisan + shares.creator)
                setShares({
                  platform: newValue,
                  artisan: Math.round(remaining * artisanRatio),
                  creator: Math.round(remaining * creatorRatio),
                })
              }}
              className="w-full"
            />
          </div>
        </motion.div>

        {/* Artisan Share */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-full bg-indigo/10 p-3">
              <Users className="text-indigo" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">장인</p>
              <p className="font-serif text-2xl font-semibold text-charcoal">
                {shares.artisan}%
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-indigo/5 p-4">
            <p className="text-sm text-gray-600">배분 금액</p>
            <p className="font-serif text-3xl font-semibold text-indigo">
              {artisanShare.toLocaleString()}원
            </p>
          </div>
          <div className="mt-4">
            <input
              type="range"
              min="0"
              max="100"
              value={shares.artisan}
              onChange={(e) => {
                const newValue = Number(e.target.value)
                const remaining = 100 - shares.platform - newValue
                setShares({
                  ...shares,
                  artisan: newValue,
                  creator: Math.max(0, remaining),
                })
              }}
              className="w-full"
            />
          </div>
        </motion.div>

        {/* Creator Share */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-full bg-indigo/10 p-3">
              <Sparkles className="text-indigo" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">크리에이터</p>
              <p className="font-serif text-2xl font-semibold text-charcoal">
                {shares.creator}%
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-indigo/5 p-4">
            <p className="text-sm text-gray-600">배분 금액</p>
            <p className="font-serif text-3xl font-semibold text-indigo">
              {creatorShare.toLocaleString()}원
            </p>
          </div>
          <div className="mt-4">
            <input
              type="range"
              min="0"
              max="100"
              value={shares.creator}
              onChange={(e) => {
                const newValue = Number(e.target.value)
                const remaining = 100 - shares.platform - shares.artisan
                setShares({
                  ...shares,
                  creator: Math.min(newValue, remaining),
                })
              }}
              className="w-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Visual Chart */}
      <div className="rounded-lg border border-gray-100 bg-white p-8 shadow-sm">
        <h3 className="mb-6 font-semibold text-charcoal">배분 비율 시각화</h3>
        <div className="flex h-16 overflow-hidden rounded-lg">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${shares.platform}%` }}
            transition={{ duration: 0.5 }}
            className="bg-indigo flex items-center justify-center text-sm font-medium text-white"
          >
            플랫폼 {shares.platform}%
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${shares.artisan}%` }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-indigo/80 flex items-center justify-center text-sm font-medium text-white"
          >
            장인 {shares.artisan}%
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${shares.creator}%` }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-indigo/60 flex items-center justify-center text-sm font-medium text-white"
          >
            크리에이터 {shares.creator}%
          </motion.div>
        </div>

        {/* Summary */}
        <div className="mt-8 grid grid-cols-3 gap-4 rounded-lg bg-gray-50 p-6">
          <div>
            <p className="text-sm text-gray-600">플랫폼 수익</p>
            <p className="font-semibold text-charcoal">{platformShare.toLocaleString()}원</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">장인 수익</p>
            <p className="font-semibold text-charcoal">{artisanShare.toLocaleString()}원</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">크리에이터 수익</p>
            <p className="font-semibold text-charcoal">{creatorShare.toLocaleString()}원</p>
          </div>
        </div>

        {difference !== 0 && (
          <div className="mt-4 rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
            주의: 배분 비율의 합이 100%가 아닙니다. (차이: {difference.toLocaleString()}원)
          </div>
        )}
      </div>
    </div>
  )
}

