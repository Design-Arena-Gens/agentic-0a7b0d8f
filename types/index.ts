export interface User {
  id: string
  username: string
  email?: string
  phone?: string
  profilePhoto?: string
  bio?: string
  online?: boolean
  lastSeen?: string
  themeSettings?: ThemeSettings
}

export interface Message {
  id: string
  chatId: string
  senderId: string
  content: string
  type: 'text' | 'image' | 'video' | 'audio' | 'document'
  status: 'sent' | 'delivered' | 'read'
  timestamp: string
  replyTo?: string
}

export interface Chat {
  id: string
  participants: string[]
  isGroup: boolean
  lastMessage?: Message
  name?: string
  profilePhoto?: string
  groupDescription?: string
  online?: boolean
  lastSeen?: string
  unreadCount?: number
  typing?: boolean
}

export interface Status {
  id: string
  userId: string
  content: string
  type: 'text' | 'image' | 'video'
  mediaUrl?: string
  backgroundColor?: string
  timestamp: string
  expiresAt: string
  viewers: string[]
  privacy: 'all' | 'contacts' | 'selected'
}

export interface ThemeSettings {
  mode: 'light' | 'dark'
  primaryColor: string
  secondaryColor: string
  backgroundColor: string
  messageSentColor: string
  messageReceivedColor: string
  chatBgImage?: string
}

export interface Call {
  id: string
  participants: string[]
  type: 'voice' | 'video'
  status: 'ringing' | 'connected' | 'ended'
  startedAt?: string
  endedAt?: string
}
