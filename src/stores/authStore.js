import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isAuthenticated: false
  }),
  getters: {
    isLoggedIn: (state) => state.isAuthenticated,
    currentUser: (state) => state.user,
    userInitials: (state) => {
      if (!state.user || !state.user.name) return 'U'
      const names = state.user.name.split(' ')
      if (names.length >= 2) {
        return (names[0][0] + names[1][0]).toUpperCase()
      }
      return state.user.name.charAt(0).toUpperCase()
    }
  },
  actions: {
    login(email, password) {
      // Simple mock login
      this.user = {
        id: 1,
        name: 'Student User',
        email: email,
        description: '',
        avatar: null
      }
      this.isAuthenticated = true
      localStorage.setItem('studyflow-auth', JSON.stringify({ user: this.user, isAuthenticated: true }))
    },
    logout() {
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem('studyflow-auth')
    },
    register(name, email, password) {
      // Simple mock register
      this.user = {
        id: 1,
        name: name,
        email: email,
        description: '',
        avatar: null
      }
      this.isAuthenticated = true
      localStorage.setItem('studyflow-auth', JSON.stringify({ user: this.user, isAuthenticated: true }))
    },
    updateProfile(updates) {
      if (this.user) {
        this.user = { ...this.user, ...updates }
        localStorage.setItem('studyflow-auth', JSON.stringify({ user: this.user, isAuthenticated: true }))
      }
    },
    initAuth() {
      const saved = localStorage.getItem('studyflow-auth')
      if (saved) {
        const auth = JSON.parse(saved)
        this.user = {
          ...auth.user,
          description: auth.user?.description || '',
          avatar: auth.user?.avatar || null
        }
        this.isAuthenticated = auth.isAuthenticated
      }
    }
  }
})
