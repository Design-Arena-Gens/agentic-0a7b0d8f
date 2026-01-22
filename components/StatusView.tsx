'use client'

import { useState } from 'react'
import { User, Status } from '@/types'
import { FiPlus, FiImage, FiType } from 'react-icons/fi'
import { formatDistanceToNow } from 'date-fns'

interface StatusViewProps {
  currentUser: User | null
}

export default function StatusView({ currentUser }: StatusViewProps) {
  const [statuses, setStatuses] = useState<Status[]>([
    {
      id: '1',
      userId: 'demo1',
      content: 'Having a great day! ☀️',
      type: 'text',
      backgroundColor: '#25D366',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      expiresAt: new Date(Date.now() + 82800000).toISOString(),
      viewers: [],
      privacy: 'all',
    },
    {
      id: '2',
      userId: 'demo2',
      content: 'Check out my new project!',
      type: 'text',
      backgroundColor: '#075E54',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      expiresAt: new Date(Date.now() + 79200000).toISOString(),
      viewers: ['user1'],
      privacy: 'all',
    },
  ])

  const [showCreateStatus, setShowCreateStatus] = useState(false)
  const [statusContent, setStatusContent] = useState('')
  const [statusBgColor, setStatusBgColor] = useState('#25D366')

  const handleCreateStatus = () => {
    if (statusContent.trim()) {
      const newStatus: Status = {
        id: `status_${Date.now()}`,
        userId: currentUser?.id || '',
        content: statusContent,
        type: 'text',
        backgroundColor: statusBgColor,
        timestamp: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 86400000).toISOString(), // 24 hours
        viewers: [],
        privacy: 'all',
      }
      setStatuses([newStatus, ...statuses])
      setStatusContent('')
      setShowCreateStatus(false)
    }
  }

  const getTimeAgo = (timestamp: string) => {
    try {
      return formatDistanceToNow(new Date(timestamp), { addSuffix: true })
    } catch {
      return ''
    }
  }

  const colorOptions = ['#25D366', '#075E54', '#128C7E', '#34B7F1', '#EB459E', '#F39C12', '#E74C3C', '#9B59B6']

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-gray-800">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Status</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Share text, photos, and videos that disappear in 24 hours
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {/* My Status */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wide">
            My Status
          </h3>
          <button
            onClick={() => setShowCreateStatus(true)}
            className="w-full flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center text-white">
              <FiPlus size={28} />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-900 dark:text-white">Create Status</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Share what's on your mind</p>
            </div>
          </button>
        </div>

        {/* Recent Updates */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wide">
            Recent Updates
          </h3>
          <div className="space-y-3">
            {statuses.map((status) => (
              <div
                key={status.id}
                className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center text-white font-bold text-xl ring-4 ring-primary ring-offset-2">
                  U
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white">User {status.userId}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">{status.content}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {getTimeAgo(status.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Status Modal */}
      {showCreateStatus && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md mx-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Create Status</h3>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status Type
              </label>
              <div className="flex space-x-2">
                <button className="flex-1 py-3 px-4 bg-primary text-white rounded-lg font-medium flex items-center justify-center space-x-2">
                  <FiType size={20} />
                  <span>Text</span>
                </button>
                <button className="flex-1 py-3 px-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium flex items-center justify-center space-x-2">
                  <FiImage size={20} />
                  <span>Image</span>
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Background Color
              </label>
              <div className="flex space-x-2">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    onClick={() => setStatusBgColor(color)}
                    className={`w-10 h-10 rounded-full ${
                      statusBgColor === color ? 'ring-4 ring-offset-2 ring-primary' : ''
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Status
              </label>
              <textarea
                value={statusContent}
                onChange={(e) => setStatusContent(e.target.value)}
                placeholder="What's on your mind?"
                rows={4}
                className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:text-white resize-none"
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowCreateStatus(false)}
                className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateStatus}
                className="flex-1 py-3 bg-primary text-white rounded-lg font-medium hover:bg-opacity-90 transition"
              >
                Post Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
