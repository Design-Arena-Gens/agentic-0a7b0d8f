'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import ChatList from '@/components/ChatList'
import ChatRoom from '@/components/ChatRoom'
import Discover from '@/components/Discover'
import Settings from '@/components/Settings'
import StatusView from '@/components/StatusView'
import { Chat, User, Message, ThemeSettings } from '@/types'

export default function Dashboard() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [activeTab, setActiveTab] = useState<'chats' | 'groups' | 'status' | 'discover' | 'settings'>('chats')
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null)
  const [chats, setChats] = useState<Chat[]>([])
  const [theme, setTheme] = useState<ThemeSettings>({
    mode: 'light',
    primaryColor: '#25D366',
    secondaryColor: '#075E54',
    backgroundColor: '#ECE5DD',
    messageSentColor: '#DCF8C6',
    messageReceivedColor: '#FFFFFF',
    chatBgImage: '',
  })

  useEffect(() => {
    // Load user data
    const userData = localStorage.getItem('windoo_user')
    if (userData) {
      setCurrentUser(JSON.parse(userData))
    }

    // Load saved theme
    const savedTheme = localStorage.getItem('windoo_theme')
    if (savedTheme) {
      setTheme(JSON.parse(savedTheme))
    }

    // Load demo chats
    const demoChats: Chat[] = [
      {
        id: '1',
        participants: ['user1', 'demo1'],
        isGroup: false,
        lastMessage: {
          id: 'm1',
          chatId: '1',
          senderId: 'demo1',
          content: 'Hey! How are you doing?',
          type: 'text',
          status: 'read',
          timestamp: new Date(Date.now() - 300000).toISOString(),
        },
        name: 'Alex Johnson',
        profilePhoto: '',
        online: true,
        unreadCount: 2,
      },
      {
        id: '2',
        participants: ['user1', 'demo2'],
        isGroup: false,
        lastMessage: {
          id: 'm2',
          chatId: '2',
          senderId: 'user1',
          content: 'See you tomorrow!',
          type: 'text',
          status: 'delivered',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
        },
        name: 'Sarah Williams',
        profilePhoto: '',
        online: false,
        lastSeen: new Date(Date.now() - 1800000).toISOString(),
        unreadCount: 0,
      },
      {
        id: '3',
        participants: ['user1', 'demo3', 'demo4', 'demo5'],
        isGroup: true,
        lastMessage: {
          id: 'm3',
          chatId: '3',
          senderId: 'demo3',
          content: 'Meeting at 3 PM today',
          type: 'text',
          status: 'delivered',
          timestamp: new Date(Date.now() - 7200000).toISOString(),
        },
        name: 'Project Team',
        profilePhoto: '',
        groupDescription: 'Work project discussions',
        unreadCount: 5,
      },
    ]
    setChats(demoChats)
  }, [])

  useEffect(() => {
    // Apply theme
    document.documentElement.style.setProperty('--primary-color', theme.primaryColor)
    document.documentElement.style.setProperty('--secondary-color', theme.secondaryColor)
    document.documentElement.style.setProperty('--background-color', theme.backgroundColor)
    document.documentElement.style.setProperty('--message-sent', theme.messageSentColor)
    document.documentElement.style.setProperty('--message-received', theme.messageReceivedColor)

    if (theme.mode === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const handleSendMessage = (content: string, type: 'text' | 'image' | 'video' | 'audio' | 'document' = 'text') => {
    if (!selectedChat || !currentUser) return

    const newMessage: Message = {
      id: `m${Date.now()}`,
      chatId: selectedChat.id,
      senderId: currentUser.id,
      content,
      type,
      status: 'sent',
      timestamp: new Date().toISOString(),
    }

    // Update chat with new message
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === selectedChat.id
          ? { ...chat, lastMessage: newMessage }
          : chat
      )
    )

    setSelectedChat(prev => prev ? { ...prev, lastMessage: newMessage } : null)
  }

  return (
    <div className="flex h-screen bg-lightGray dark:bg-dark">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} currentUser={currentUser} />

      <div className="flex flex-1 overflow-hidden">
        {activeTab === 'settings' ? (
          <Settings theme={theme} setTheme={setTheme} currentUser={currentUser} setCurrentUser={setCurrentUser} />
        ) : activeTab === 'discover' ? (
          <Discover currentUser={currentUser} setChats={setChats} />
        ) : activeTab === 'status' ? (
          <StatusView currentUser={currentUser} />
        ) : (
          <>
            <ChatList
              chats={chats}
              selectedChat={selectedChat}
              setSelectedChat={setSelectedChat}
              activeTab={activeTab}
              currentUser={currentUser}
            />

            <ChatRoom
              chat={selectedChat}
              currentUser={currentUser}
              onSendMessage={handleSendMessage}
              theme={theme}
            />
          </>
        )}
      </div>
    </div>
  )
}
