import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    darkMode: JSON.parse(localStorage.getItem('studyflow-theme') || 'false')
  }),
  getters: {
    isDarkMode: (state) => state.darkMode,
    themeClass: (state) => state.darkMode ? 'dark' : 'light'
  },
  actions: {
    toggleTheme() {
      this.darkMode = !this.darkMode
      this.saveToLocalStorage()
      this.applyTheme()
    },
    setDarkMode(value) {
      this.darkMode = value
      this.saveToLocalStorage()
      this.applyTheme()
    },
    saveToLocalStorage() {
      localStorage.setItem('studyflow-theme', JSON.stringify(this.darkMode))
    },
    applyTheme() {
      if (this.darkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    },
    initTheme() {
      this.applyTheme()
    }
  }
})
