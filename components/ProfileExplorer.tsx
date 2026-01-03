'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, Users, Video, Camera, Palette } from 'lucide-react'

type ProfileType = 'artisan' | 'creator'

interface Artisan {
  id: string
  name: string
  skills: string[]
  experience: number
  collaborationField: string
  avatar: string
}

interface Creator {
  id: string
  name: string
  contentTypes: string[]
  followers: number
  collaborationStyle: string
  avatar: string
}

const mockArtisans: Artisan[] = [
  {
    id: 'a1',
    name: '김칠기',
    skills: ['나전칠기', '전통 공예'],
    experience: 15,
    collaborationField: '프리미엄 제품 제작',
    avatar: '👨‍🎨',
  },
  {
    id: 'a2',
    name: '박매듭',
    skills: ['전통 매듭', '장식품'],
    experience: 12,
    collaborationField: '현대적 액세서리',
    avatar: '👨‍🔧',
  },
  {
    id: 'a3',
    name: '정도예',
    skills: ['한지 공예', '종이 장식'],
    experience: 20,
    collaborationField: '패키징 디자인',
    avatar: '👨‍🎭',
  },
  {
    id: 'a4',
    name: '최도자',
    skills: ['도예', '전통 도자기'],
    experience: 18,
    collaborationField: '라이프스타일 제품',
    avatar: '👨‍🏺',
  },
]

const mockCreators: Creator[] = [
  {
    id: 'c1',
    name: '이브랜딩',
    contentTypes: ['브랜딩', '그래픽 디자인'],
    followers: 125000,
    collaborationStyle: '프리미엄 브랜드 개발',
    avatar: '👩‍💻',
  },
  {
    id: 'c2',
    name: '최숏폼',
    contentTypes: ['숏폼', '바이럴 콘텐츠'],
    followers: 850000,
    collaborationStyle: '트렌디한 마케팅',
    avatar: '👩‍🎬',
  },
  {
    id: 'c3',
    name: '강포토',
    contentTypes: ['제품 사진', '컨셉 포토'],
    followers: 320000,
    collaborationStyle: '프리미엄 이미지 제작',
    avatar: '👩‍📷',
  },
  {
    id: 'c4',
    name: '윤콘텐츠',
    contentTypes: ['스토리텔링', '다큐멘터리'],
    followers: 450000,
    collaborationStyle: '감성적 스토리 전달',
    avatar: '👩‍🎥',
  },
]

export default function ProfileExplorer() {
  const [profileType, setProfileType] = useState<ProfileType>('artisan')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredArtisans = mockArtisans.filter(
    (artisan) =>
      artisan.name.includes(searchQuery) ||
      artisan.skills.some((skill) => skill.includes(searchQuery))
  )

  const filteredCreators = mockCreators.filter(
    (creator) =>
      creator.name.includes(searchQuery) ||
      creator.contentTypes.some((type) => type.includes(searchQuery))
  )

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="font-serif text-3xl font-semibold text-charcoal">프로필 탐색</h2>
        <div className="flex items-center gap-4">
          <div className="flex rounded-lg border border-gray-200 bg-white">
            <button
              onClick={() => setProfileType('artisan')}
              className={`px-4 py-2 text-sm transition-colors ${
                profileType === 'artisan'
                  ? 'bg-indigo text-white'
                  : 'text-gray-600 hover:text-charcoal'
              }`}
            >
              장인
            </button>
            <button
              onClick={() => setProfileType('creator')}
              className={`px-4 py-2 text-sm transition-colors ${
                profileType === 'creator'
                  ? 'bg-indigo text-white'
                  : 'text-gray-600 hover:text-charcoal'
              }`}
            >
              크리에이터
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 flex gap-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="이름, 기술, 분야로 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 pl-10 text-sm focus:border-indigo focus:outline-none"
          />
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>
      </div>

      {/* Profile Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {profileType === 'artisan'
          ? filteredArtisans.map((artisan, index) => (
              <motion.div
                key={artisan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="text-4xl">{artisan.avatar}</div>
                  <div>
                    <h3 className="font-semibold text-charcoal">{artisan.name}</h3>
                    <p className="text-sm text-gray-500">경력 {artisan.experience}년</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="mb-2 flex items-center gap-2">
                    <Palette className="text-indigo" size={16} />
                    <span className="text-sm font-medium text-gray-700">보유 기술</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {artisan.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-indigo/10 px-3 py-1 text-xs text-indigo"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-xs text-gray-600">협업 희망 분야</p>
                  <p className="text-sm font-medium text-charcoal">
                    {artisan.collaborationField}
                  </p>
                </div>
              </motion.div>
            ))
          : filteredCreators.map((creator, index) => (
              <motion.div
                key={creator.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="text-4xl">{creator.avatar}</div>
                  <div>
                    <h3 className="font-semibold text-charcoal">{creator.name}</h3>
                    <p className="text-sm text-gray-500">
                      팔로워 {creator.followers.toLocaleString()}명
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="mb-2 flex items-center gap-2">
                    <Video className="text-indigo" size={16} />
                    <span className="text-sm font-medium text-gray-700">주요 콘텐츠</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {creator.contentTypes.map((type) => (
                      <span
                        key={type}
                        className="rounded-full bg-indigo/10 px-3 py-1 text-xs text-indigo"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-xs text-gray-600">협업 스타일</p>
                  <p className="text-sm font-medium text-charcoal">
                    {creator.collaborationStyle}
                  </p>
                </div>
              </motion.div>
            ))}
      </div>
    </div>
  )
}


