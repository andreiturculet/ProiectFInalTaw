import { defineStore } from 'pinia'

export const useFavoriteStore = defineStore('favorite', {
  state: () => ({
    favorites: JSON.parse(localStorage.getItem('studyflow-favorites') || '[]')
  }),
  getters: {
    allFavorites: (state) => state.favorites,
    isFavorite: (state) => (id) => {
      return state.favorites.includes(parseInt(id))
    },
    favoritesCount: (state) => state.favorites.length,
    hasFavorites: (state) => state.favorites.length > 0
  },
  actions: {
    addFavorite(id) {
      const locationId = parseInt(id)
      if (!this.favorites.includes(locationId)) {
        this.favorites.push(locationId)
        this.saveToLocalStorage()
      }
    },
    removeFavorite(id) {
      const locationId = parseInt(id)
      const index = this.favorites.indexOf(locationId)
      if (index > -1) {
        this.favorites.splice(index, 1)
        this.saveToLocalStorage()
      }
    },
    toggleFavorite(id) {
      const locationId = parseInt(id)
      if (this.favorites.includes(locationId)) {
        this.removeFavorite(locationId)
      } else {
        this.addFavorite(locationId)
      }
    },
    clearFavorites() {
      this.favorites = []
      this.saveToLocalStorage()
    },
    saveToLocalStorage() {
      localStorage.setItem('studyflow-favorites', JSON.stringify(this.favorites))
    }
  }
})
