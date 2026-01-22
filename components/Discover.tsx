'use client'

import { useState } from 'react'
import { User, Chat } from '@/types'
import { FiSearch, FiUserPlus, FiMapPin } from 'react-icons/fi'

interface DiscoverProps {
  currentUser: User | null
  setChats: React.Dispatch<React.SetStateAction<Chat[]>>
}

export default function Discover({ currentUser, setChats }: DiscoverProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'username' | 'interests' | 'location'>('all')

  const demoUsers = [
    {
      id: 'disc1',
      username: 'mike_tech',
      bio: 'Software developer | Tech enthusiast',
      interests: ['coding', 'gaming', 'music'],
      location: 'San Francisco, CA',
      online: true,
    },
    {
      id: 'disc2',
      username: 'jane_designs',
      bio: 'UI/UX Designer | Creative mind',
      interests: ['design', 'art', 'photography'],
      location: 'New York, NY',
      online: false,
    },
    {
      id: 'disc3',
      username: 'alex_fit',
      bio: 'Fitness coach | Marathon runner',
      interests: ['fitness', 'running', 'nutrition'],
      location: 'Los Angeles, CA',
      online: true,
    },
    {
      id: 'disc4',
      username: 'sarah_books',
      bio: 'Bookworm | Coffee lover',
      interests: ['reading', 'writing', 'coffee'],
      location: 'Seattle, WA',
      online: false,
    },
  ]

  const filteredUsers = demoUsers.filter((user) => {
    const query = searchQuery.toLowerCase()
    if (selectedFilter === 'username') {
      return user.username.toLowerCase().includes(query)
    } else if (selectedFilter === 'interests') {
      return user.interests.some((interest) => interest.toLowerCase().includes(query))
    } else if (selectedFilter === 'location') {
      return user.location.toLowerCase().includes(query)
    }
    return (
      user.username.toLowerCase().includes(query) ||
      user.bio.toLowerCase().includes(query) ||
      user.interests.some((interest) => interest.toLowerCase().includes(query))
    )
  })

  const handleAddFriend = (user: typeof demoUsers[0]) => {
    const newChat: Chat = {
      id: `chat_${Date.now()}`,
      participants: [currentUser?.id || '', user.id],
      isGroup: false,
      name: user.username,
      profilePhoto: '',
      online: user.online,
      unreadCount: 0,
    }
    setChats((prev) => [newChat, ...prev])
    alert(`Friend request sent to ${user.username}!`)
  }

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-gray-800">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Discover People</h2>

        <div className="relative mb-4">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by username, interests, location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:text-white"
          />
        </div>

        <div className="flex space-x-2">
          {(['all', 'username', 'interests', 'location'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-lg font-medium capitalize transition ${
                selectedFilter === filter
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
        {filteredUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <FiSearch size={48} className="mb-4" />
            <p>No users found</p>
            <p className="text-sm mt-2">Try adjusting your search</p>
          </div>
        ) : (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white dark:bg-gray-700 rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center text-white font-bold text-2xl">
                      {user.username[0].toUpperCase()}
                    </div>
                    {user.online && (
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-primary rounded-full border-2 border-white dark:border-gray-700"></div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                      {user.username}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{user.bio}</p>

                    <div className="flex flex-wrap gap-2 mb-2">
                      {user.interests.map((interest) => (
                        <span
                          key={interest}
                          className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                        >
                          #{interest}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <FiMapPin size={14} className="mr-1" />
                      {user.location}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleAddFriend(user)}
                  className="ml-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition flex items-center space-x-2"
                >
                  <FiUserPlus size={18} />
                  <span>Add</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
