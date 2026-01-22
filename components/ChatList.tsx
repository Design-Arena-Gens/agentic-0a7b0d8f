'use client'

import { useState } from 'react'
import { Chat, User } from '@/types'
import { FiSearch, FiMoreVertical } from 'react-icons/fi'
import { formatDistanceToNow } from 'date-fns'

interface ChatListProps {
  chats: Chat[]
  selectedChat: Chat | null
  setSelectedChat: (chat: Chat) => void
  activeTab: 'chats' | 'groups' | 'status' | 'discover' | 'settings'
  currentUser: User | null
}

export default function ChatList({
  chats,
  selectedChat,
  setSelectedChat,
  activeTab,
  currentUser,
}: ChatListProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredChats = chats.filter((chat) => {
    const matchesSearch = chat.name?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab =
      activeTab === 'groups' ? chat.isGroup : activeTab === 'chats' ? !chat.isGroup : true
    return matchesSearch && matchesTab
  })

  const getTimeAgo = (timestamp: string) => {
    try {
      return formatDistanceToNow(new Date(timestamp), { addSuffix: true })
    } catch {
      return ''
    }
  }

  return (
    <div className="w-96 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            {activeTab === 'chats' ? 'Chats' : activeTab === 'groups' ? 'Groups' : 'Chats'}
          </h2>
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <FiMoreVertical className="text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:text-white"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <p>No conversations yet</p>
            <p className="text-sm mt-2">Start a new chat!</p>
          </div>
        ) : (
          filteredChats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`w-full p-4 flex items-start space-x-3 hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 transition ${
                selectedChat?.id === chat.id ? 'bg-gray-100 dark:bg-gray-700' : ''
              }`}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center text-white font-semibold">
                  {chat.name?.[0]?.toUpperCase() || 'U'}
                </div>
                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-white dark:border-gray-800"></div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                    {chat.name}
                  </h3>
                  {chat.lastMessage && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {getTimeAgo(chat.lastMessage.timestamp)}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600 dark:text-gray-300 truncate">
                    {chat.typing ? (
                      <span className="text-primary italic">typing...</span>
                    ) : (
                      chat.lastMessage?.content || 'No messages yet'
                    )}
                  </p>
                  {(chat.unreadCount ?? 0) > 0 && (
                    <span className="ml-2 px-2 py-0.5 bg-primary text-white text-xs font-semibold rounded-full">
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
