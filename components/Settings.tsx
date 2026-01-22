'use client'

import { useState } from 'react'
import { User, ThemeSettings } from '@/types'
import {
  FiUser,
  FiLock,
  FiMoon,
  FiSun,
  FiBell,
  FiShield,
  FiEdit2,
} from 'react-icons/fi'
import { FaPalette } from 'react-icons/fa'

interface SettingsProps {
  theme: ThemeSettings
  setTheme: (theme: ThemeSettings) => void
  currentUser: User | null
  setCurrentUser: (user: User) => void
}

export default function Settings({ theme, setTheme, currentUser, setCurrentUser }: SettingsProps) {
  const [activeSection, setActiveSection] = useState<'profile' | 'theme' | 'privacy' | 'notifications'>('profile')
  const [editingProfile, setEditingProfile] = useState(false)
  const [profileData, setProfileData] = useState({
    username: currentUser?.username || '',
    bio: currentUser?.bio || '',
  })

  const handleSaveProfile = () => {
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        username: profileData.username,
        bio: profileData.bio,
      }
      setCurrentUser(updatedUser)
      localStorage.setItem('windoo_user', JSON.stringify(updatedUser))
      setEditingProfile(false)
    }
  }

  const handleThemeChange = (updates: Partial<ThemeSettings>) => {
    const newTheme = { ...theme, ...updates }
    setTheme(newTheme)
    localStorage.setItem('windoo_theme', JSON.stringify(newTheme))
  }

  const presetThemes = [
    {
      name: 'Classic WhatsApp',
      colors: {
        primaryColor: '#25D366',
        secondaryColor: '#075E54',
        backgroundColor: '#ECE5DD',
        messageSentColor: '#DCF8C6',
        messageReceivedColor: '#FFFFFF',
      },
    },
    {
      name: 'Ocean Blue',
      colors: {
        primaryColor: '#00A8E8',
        secondaryColor: '#003459',
        backgroundColor: '#E3F2FD',
        messageSentColor: '#BBDEFB',
        messageReceivedColor: '#FFFFFF',
      },
    },
    {
      name: 'Sunset Orange',
      colors: {
        primaryColor: '#FF6B35',
        secondaryColor: '#884A39',
        backgroundColor: '#FFF4E6',
        messageSentColor: '#FFE0B2',
        messageReceivedColor: '#FFFFFF',
      },
    },
    {
      name: 'Purple Dream',
      colors: {
        primaryColor: '#9B59B6',
        secondaryColor: '#6C3483',
        backgroundColor: '#F4ECF7',
        messageSentColor: '#E8DAEF',
        messageReceivedColor: '#FFFFFF',
      },
    },
  ]

  const sections = [
    { id: 'profile' as const, icon: FiUser, label: 'Profile' },
    { id: 'theme' as const, icon: FaPalette, label: 'Themes' },
    { id: 'privacy' as const, icon: FiShield, label: 'Privacy' },
    { id: 'notifications' as const, icon: FiBell, label: 'Notifications' },
  ]

  return (
    <div className="flex-1 flex bg-white dark:bg-gray-800">
      {/* Settings Sidebar */}
      <div className="w-80 border-r border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Settings</h2>
        <nav className="space-y-2">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  activeSection === section.id
                    ? 'bg-primary text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{section.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
        {/* Profile Settings */}
        {activeSection === 'profile' && (
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Profile Settings</h3>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 mb-6">
              <div className="flex items-center space-x-6 mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center text-white font-bold text-4xl">
                  {currentUser?.username?.[0]?.toUpperCase() || 'W'}
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                    {currentUser?.username}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">{currentUser?.email}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{currentUser?.phone}</p>
                </div>
                <button
                  onClick={() => setEditingProfile(!editingProfile)}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition flex items-center space-x-2"
                >
                  <FiEdit2 size={16} />
                  <span>Edit</span>
                </button>
              </div>

              {editingProfile && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      value={profileData.username}
                      onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                      className="w-full px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bio
                    </label>
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:text-white resize-none"
                    />
                  </div>

                  <button
                    onClick={handleSaveProfile}
                    className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-opacity-90 transition"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Theme Settings */}
        {activeSection === 'theme' && (
          <div className="max-w-4xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Theme Customization</h3>

            {/* Dark Mode Toggle */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {theme.mode === 'dark' ? <FiMoon size={24} /> : <FiSun size={24} />}
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Dark Mode</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Toggle between light and dark themes
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    handleThemeChange({ mode: theme.mode === 'light' ? 'dark' : 'light' })
                  }
                  className={`relative w-16 h-8 rounded-full transition ${
                    theme.mode === 'dark' ? 'bg-primary' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      theme.mode === 'dark' ? 'translate-x-8' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Preset Themes */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Preset Themes</h4>
              <div className="grid grid-cols-2 gap-4">
                {presetThemes.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => handleThemeChange(preset.colors)}
                    className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition text-left"
                  >
                    <p className="font-semibold text-gray-900 dark:text-white mb-3">
                      {preset.name}
                    </p>
                    <div className="flex space-x-2">
                      <div
                        className="w-8 h-8 rounded-full"
                        style={{ backgroundColor: preset.colors.primaryColor }}
                      />
                      <div
                        className="w-8 h-8 rounded-full"
                        style={{ backgroundColor: preset.colors.secondaryColor }}
                      />
                      <div
                        className="w-8 h-8 rounded-full"
                        style={{ backgroundColor: preset.colors.messageSentColor }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Colors */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Custom Colors</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Primary Color
                  </label>
                  <input
                    type="color"
                    value={theme.primaryColor}
                    onChange={(e) => handleThemeChange({ primaryColor: e.target.value })}
                    className="w-full h-12 rounded-lg cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Secondary Color
                  </label>
                  <input
                    type="color"
                    value={theme.secondaryColor}
                    onChange={(e) => handleThemeChange({ secondaryColor: e.target.value })}
                    className="w-full h-12 rounded-lg cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Chat Background
                  </label>
                  <input
                    type="color"
                    value={theme.backgroundColor}
                    onChange={(e) => handleThemeChange({ backgroundColor: e.target.value })}
                    className="w-full h-12 rounded-lg cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Sent Message
                  </label>
                  <input
                    type="color"
                    value={theme.messageSentColor}
                    onChange={(e) => handleThemeChange({ messageSentColor: e.target.value })}
                    className="w-full h-12 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Privacy Settings */}
        {activeSection === 'privacy' && (
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Privacy & Security</h3>

            <div className="space-y-4">
              {[
                { label: 'Last Seen', description: 'Control who can see your last seen status' },
                { label: 'Profile Photo', description: 'Control who can see your profile photo' },
                { label: 'Status', description: 'Control who can view your status updates' },
                { label: 'Read Receipts', description: 'Show when you have read messages' },
                { label: 'Blocked Users', description: 'Manage your blocked users list' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 flex items-center justify-between"
                >
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{item.label}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{item.description}</p>
                  </div>
                  <select className="px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:text-white">
                    <option>Everyone</option>
                    <option>Contacts</option>
                    <option>Nobody</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notifications Settings */}
        {activeSection === 'notifications' && (
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Notifications</h3>

            <div className="space-y-4">
              {[
                { label: 'Message Notifications', description: 'Receive notifications for new messages' },
                { label: 'Group Notifications', description: 'Receive notifications for group messages' },
                { label: 'Call Notifications', description: 'Receive notifications for incoming calls' },
                { label: 'Status Updates', description: 'Get notified about status updates' },
                { label: 'Sound', description: 'Play sound for notifications' },
                { label: 'Vibrate', description: 'Vibrate for notifications' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 flex items-center justify-between"
                >
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{item.label}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{item.description}</p>
                  </div>
                  <button className="relative w-16 h-8 rounded-full bg-primary">
                    <div className="absolute top-1 right-1 w-6 h-6 bg-white rounded-full" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
