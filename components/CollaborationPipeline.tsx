'use client'

import { motion } from 'framer-motion'
import { User, Clock, CheckCircle2, Circle } from 'lucide-react'

type Stage = 'planning' | 'prototype' | 'content' | 'sales'

interface Project {
  id: string
  name: string
  artisan: { name: string; avatar: string }
  creator: { name: string; avatar: string }
  currentStage: Stage
  stages: {
    planning: { completed: boolean; assignee: 'artisan' | 'creator' | 'both'; date?: string }
    prototype: { completed: boolean; assignee: 'artisan' | 'creator' | 'both'; date?: string }
    content: { completed: boolean; assignee: 'artisan' | 'creator' | 'both'; date?: string }
    sales: { completed: boolean; assignee: 'artisan' | 'creator' | 'both'; date?: string }
  }
}

const mockProjects: Project[] = [
  {
    id: 'p1',
    name: '나전칠기 프리미엄 액세서리',
    artisan: { name: '김칠기', avatar: '👨‍🎨' },
    creator: { name: '이브랜딩', avatar: '👩‍💻' },
    currentStage: 'content',
    stages: {
      planning: { completed: true, assignee: 'both', date: '2024-01-15' },
      prototype: { completed: true, assignee: 'artisan', date: '2024-02-10' },
      content: { completed: false, assignee: 'creator' },
      sales: { completed: false, assignee: 'both' },
    },
  },
  {
    id: 'p2',
    name: '전통 매듭 현대적 재해석',
    artisan: { name: '박매듭', avatar: '👨‍🔧' },
    creator: { name: '최숏폼', avatar: '👩‍🎬' },
    currentStage: 'prototype',
    stages: {
      planning: { completed: true, assignee: 'both', date: '2024-02-01' },
      prototype: { completed: false, assignee: 'artisan' },
      content: { completed: false, assignee: 'creator' },
      sales: { completed: false, assignee: 'both' },
    },
  },
  {
    id: 'p3',
    name: '한지 공예 패키징 컬렉션',
    artisan: { name: '정도예', avatar: '👨‍🎭' },
    creator: { name: '강포토', avatar: '👩‍📷' },
    currentStage: 'sales',
    stages: {
      planning: { completed: true, assignee: 'both', date: '2024-01-20' },
      prototype: { completed: true, assignee: 'artisan', date: '2024-02-05' },
      content: { completed: true, assignee: 'creator', date: '2024-02-20' },
      sales: { completed: false, assignee: 'both' },
    },
  },
]

const stageLabels: Record<Stage, string> = {
  planning: '기획',
  prototype: '시제품 제작',
  content: '콘텐츠 제작',
  sales: '판매',
}

export default function CollaborationPipeline() {
  const getStageIcon = (completed: boolean, isCurrent: boolean) => {
    if (completed) {
      return <CheckCircle2 className="text-green-600" size={20} />
    }
    if (isCurrent) {
      return <Clock className="text-indigo" size={20} />
    }
    return <Circle className="text-gray-300" size={20} />
  }

  const getAssigneeIcons = (assignee: 'artisan' | 'creator' | 'both', project: Project) => {
    if (assignee === 'artisan') {
      return <span className="text-xl">{project.artisan.avatar}</span>
    }
    if (assignee === 'creator') {
      return <span className="text-xl">{project.creator.avatar}</span>
    }
    return (
      <div className="flex -space-x-2">
        <span className="text-xl">{project.artisan.avatar}</span>
        <span className="text-xl">{project.creator.avatar}</span>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h2 className="mb-12 font-serif text-3xl font-semibold text-charcoal">
        협업 프로젝트 관리
      </h2>

      <div className="space-y-8">
        {mockProjects.map((project, projectIndex) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: projectIndex * 0.1 }}
            className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="mb-2 font-semibold text-charcoal">{project.name}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{project.artisan.name}</span>
                  </div>
                  <span>×</span>
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{project.creator.name}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              <div className="flex items-center justify-between">
                {Object.entries(project.stages).map(([stage, data], index) => {
                  const stageKey = stage as Stage
                  const isCurrent = project.currentStage === stageKey
                  const isCompleted = data.completed
                  const isPast = Object.keys(project.stages).indexOf(project.currentStage) > index

                  return (
                    <div key={stage} className="flex-1">
                      <div className="flex items-center">
                        <div className="flex flex-col items-center">
                          <div
                            className={`mb-2 flex h-12 w-12 items-center justify-center rounded-full border-2 ${
                              isCompleted
                                ? 'border-green-600 bg-green-50'
                                : isCurrent
                                  ? 'border-indigo bg-indigo/10'
                                  : 'border-gray-200 bg-gray-50'
                            }`}
                          >
                            {getStageIcon(isCompleted, isCurrent)}
                          </div>
                          <p
                            className={`mb-1 text-xs font-medium ${
                              isCurrent ? 'text-indigo' : isCompleted ? 'text-green-600' : 'text-gray-400'
                            }`}
                          >
                            {stageLabels[stageKey]}
                          </p>
                          {data.date && (
                            <p className="text-xs text-gray-500">{data.date}</p>
                          )}
                          <div className="mt-2">
                            {getAssigneeIcons(data.assignee, project)}
                          </div>
                        </div>
                        {index < Object.keys(project.stages).length - 1 && (
                          <div
                            className={`mx-2 h-0.5 flex-1 ${
                              isPast || isCompleted ? 'bg-green-600' : 'bg-gray-200'
                            }`}
                          />
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}


