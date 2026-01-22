'use client'

import { User } from '@/types'
import {
  FiMessageSquare,
  FiUsers,
  FiClock,
  FiCompass,
  FiSettings
} from 'react-icons/fi'

interface SidebarProps {
  activeTab: 'chats' | 'groups' | 'status' | 'discover' | 'settings'
  setActiveTab: (tab: 'chats' | 'groups' | 'status' | 'discover' | 'settings') => void
  currentUser: User | null
}

export default function Sidebar({ activeTab, setActiveTab, currentUser }: SidebarProps) {
  const navItems = [
    { id: 'chats' as const, icon: FiMessageSquare, label: 'Chats' },
    { id: 'groups' as const, icon: FiUsers, label: 'Groups' },
    { id: 'status' as const, icon: FiClock, label: 'Status' },
    { id: 'discover' as const, icon: FiCompass, label: 'Discover' },
    { id: 'settings' as const, icon: FiSettings, label: 'Settings' },
  ]

  return (
    <div className="w-20 bg-secondary dark:bg-gray-900 flex flex-col items-center py-6 space-y-8">
      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl">
        {currentUser?.username?.[0]?.toUpperCase() || 'W'}
      </div>

      <nav className="flex-1 flex flex-col space-y-6">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
              title={item.label}
            >
              <Icon size={24} />
              <span className="text-xs mt-1">{item.label}</span>
              {isActive && (
                <div className="absolute left-0 w-1 h-8 bg-white rounded-r"></div>
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
