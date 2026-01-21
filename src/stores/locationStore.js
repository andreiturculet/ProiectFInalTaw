import { defineStore } from 'pinia'
import { oradeaLocations } from '../data/locations'

export const useLocationStore = defineStore('location', {
  state: () => ({
    locations: oradeaLocations.map(loc => ({
      ...loc,
      image: loc.imageURL || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      lighting: loc.amenities?.includes('natural') ? 90 : 75
    }))
  }),
  getters: {
    allLocations: (state) => state.locations,
    getById: (state) => (id) => {
      return state.locations.find(location => location.id === parseInt(id))
    },
    openLocations: (state) => {
      return state.locations.filter(location => location.isOpen)
    },
    topRated: (state) => {
      return [...state.locations].sort((a, b) => b.rating - a.rating)
    },
    byVibeTag: (state) => (tag) => {
      return state.locations.filter(location => 
        location.vibeTags?.some(vibeTag => 
          vibeTag.toLowerCase().includes(tag.toLowerCase())
        )
      )
    },
    byType: (state) => (type) => {
      return state.locations.filter(location => 
        location.type?.toLowerCase() === type.toLowerCase()
      )
    }
  },
  actions: {
    addLocation(location) {
      this.locations.push({
        ...location,
        id: Math.max(...this.locations.map(l => l.id)) + 1
      })
    },
    updateLocation(id, updates) {
      const index = this.locations.findIndex(l => l.id === id)
      if (index !== -1) {
        this.locations[index] = { ...this.locations[index], ...updates }
      }
    },
    deleteLocation(id) {
      const index = this.locations.findIndex(l => l.id === id)
      if (index !== -1) {
        this.locations.splice(index, 1)
      }
    }
  }
})
