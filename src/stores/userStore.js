import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: {
      id: 1,
      name: 'Student User',
      email: 'student@example.com',
      avatar: 'https://ui-avatars.com/api/?name=Student+User&background=4f46e5&color=fff',
      studyHours: 127,
      points: 2450,
      level: 12,
      favoriteSpot: 'Quiet Corner Library',
      streak: 15,
      joinedDate: '2024-01-15'
    },
    notifications: {
      enabled: true,
      frequency: 'daily'
    },
    preferences: {
      defaultFilters: [],
      preferredVibes: ['Quiet', 'WiFi']
    }
  }),
  getters: {
    userName: (state) => state.user.name,
    userAvatar: (state) => state.user.avatar,
    totalStudyHours: (state) => state.user.studyHours,
    userPoints: (state) => state.user.points,
    userLevel: (state) => state.user.level,
    favoriteSpot: (state) => state.user.favoriteSpot,
    studyStreak: (state) => state.user.streak,
    notificationsEnabled: (state) => state.notifications.enabled,
    nextLevelPoints: (state) => {
      const currentLevel = state.user.level
      return (currentLevel + 1) * 200
    },
    pointsProgress: (state) => {
      const currentLevel = state.user.level
      const nextLevelPoints = (currentLevel + 1) * 200
      const progress = state.user.points - (currentLevel * 200)
      const needed = nextLevelPoints - (currentLevel * 200)
      return Math.round((progress / needed) * 100)
    }
  },
  actions: {
    updateProfile(data) {
      this.user = { ...this.user, ...data }
    },
    addStudyHours(hours) {
      this.user.studyHours += hours
    },
    addPoints(points) {
      this.user.points += points
    },
    setNotifications(enabled) {
      this.notifications.enabled = enabled
    },
    setNotificationFrequency(frequency) {
      this.notifications.frequency = frequency
    },
    updatePreferences(preferences) {
      this.preferences = { ...this.preferences, ...preferences }
    },
    incrementStreak() {
      this.user.streak += 1
    },
    resetStreak() {
      this.user.streak = 0
    }
  }
})
