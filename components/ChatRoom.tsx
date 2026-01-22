'use client'

import { useState, useEffect, useRef } from 'react'
import { Chat, User, Message, ThemeSettings } from '@/types'
import {
  FiPhone,
  FiVideo,
  FiMoreVertical,
  FiSmile,
  FiPaperclip,
  FiMic,
  FiSend,
  FiCheck,
  FiCheckCircle,
} from 'react-icons/fi'
import { formatDistanceToNow } from 'date-fns'

interface ChatRoomProps {
  chat: Chat | null
  currentUser: User | null
  onSendMessage: (content: string, type?: 'text' | 'image' | 'video' | 'audio' | 'document') => void
  theme: ThemeSettings
}

export default function ChatRoom({ chat, currentUser, onSendMessage, theme }: ChatRoomProps) {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chat) {
      // Load demo messages for selected chat
      const demoMessages: Message[] = [
        {
          id: '1',
          chatId: chat.id,
          senderId: chat.participants[1],
          content: 'Hey! How are you doing?',
          type: 'text',
          status: 'read',
          timestamp: new Date(Date.now() - 300000).toISOString(),
        },
        {
          id: '2',
          chatId: chat.id,
          senderId: currentUser?.id || '',
          content: "I'm doing great! Thanks for asking 😊",
          type: 'text',
          status: 'read',
          timestamp: new Date(Date.now() - 240000).toISOString(),
        },
        {
          id: '3',
          chatId: chat.id,
          senderId: chat.participants[1],
          content: 'Want to catch up this weekend?',
          type: 'text',
          status: 'read',
          timestamp: new Date(Date.now() - 180000).toISOString(),
        },
      ]
      setMessages(demoMessages)
    }
  }, [chat, currentUser])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message.trim())

      const newMessage: Message = {
        id: `m${Date.now()}`,
        chatId: chat?.id || '',
        senderId: currentUser?.id || '',
        content: message.trim(),
        type: 'text',
        status: 'sent',
        timestamp: new Date().toISOString(),
      }

      setMessages([...messages, newMessage])
      setMessage('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const getMessageStatus = (status: string) => {
    switch (status) {
      case 'sent':
        return <FiCheck className="text-gray-400" size={16} />
      case 'delivered':
        return <FiCheck className="text-gray-400" size={16} />
      case 'read':
        return <FiCheckCircle className="text-blue-500" size={16} />
      default:
        return null
    }
  }

  const getTimeAgo = (timestamp: string) => {
    try {
      return formatDistanceToNow(new Date(timestamp), { addSuffix: true })
    } catch {
      return ''
    }
  }

  if (!chat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center">
            <span className="text-6xl text-white font-bold">W</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Welcome to WINDOO</h2>
          <p className="text-gray-600 dark:text-gray-400">Select a chat to start messaging</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Chat Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center text-white font-semibold">
              {chat.name?.[0]?.toUpperCase() || 'U'}
            </div>
            {chat.online && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-white dark:border-gray-800"></div>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{chat.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {chat.typing ? (
                <span className="text-primary">typing...</span>
              ) : chat.online ? (
                'Online'
              ) : chat.lastSeen ? (
                `Last seen ${getTimeAgo(chat.lastSeen)}`
              ) : (
                'Offline'
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <FiPhone className="text-gray-600 dark:text-gray-300" size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <FiVideo className="text-gray-600 dark:text-gray-300" size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <FiMoreVertical className="text-gray-600 dark:text-gray-300" size={20} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div
        className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide"
        style={{
          backgroundColor: theme.backgroundColor,
          backgroundImage: theme.chatBgImage ? `url(${theme.chatBgImage})` : undefined,
        }}
      >
        {messages.map((msg) => {
          const isSent = msg.senderId === currentUser?.id
          return (
            <div
              key={msg.id}
              className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-md px-4 py-2 rounded-lg shadow ${
                  isSent
                    ? 'rounded-br-none'
                    : 'rounded-bl-none'
                }`}
                style={{
                  backgroundColor: isSent ? theme.messageSentColor : theme.messageReceivedColor,
                }}
              >
                <p className="text-gray-800 dark:text-gray-100 break-words">{msg.content}</p>
                <div className="flex items-center justify-end space-x-1 mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {isSent && getMessageStatus(msg.status)}
                </div>
              </div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            <FiSmile className="text-gray-600 dark:text-gray-300" size={24} />
          </button>

          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <FiPaperclip className="text-gray-600 dark:text-gray-300" size={24} />
          </button>

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:text-white"
          />

          {message.trim() ? (
            <button
              onClick={handleSend}
              className="p-3 rounded-full bg-primary hover:bg-opacity-90 transition"
            >
              <FiSend className="text-white" size={20} />
            </button>
          ) : (
            <button className="p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              <FiMic className="text-gray-600 dark:text-gray-300" size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
