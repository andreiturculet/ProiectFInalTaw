import { defineStore } from 'pinia'

export const useFilterStore = defineStore('filter', {
  state: () => ({
    searchQuery: '',
    selectedVibes: [],
    availableVibes: [
      'Quiet',
      'Coffee',
      'WiFi',
      'Outlets',
      'Natural Light',
      'Background Noise',
      'Outdoor',
      'Modern',
      'Collaborative',
      'Late Night',
      'Scenic',
      'Peaceful',
      'Minimalist',
      'Library',
      'University',
      'Free',
      'Historic',
      'Familiar',
      'Reliable',
      'Chain'
    ],
    sortBy: 'rating',
    showOpenOnly: false,
    showCafes: false,
    showLibraries: false
  }),
  getters: {
    currentSearch: (state) => state.searchQuery,
    activeVibes: (state) => state.selectedVibes,
    allVibes: (state) => state.availableVibes,
    currentSort: (state) => state.sortBy,
    openOnlyFilter: (state) => state.showOpenOnly,
    hasActiveFilters: (state) => {
      return (
        state.searchQuery.length > 0 ||
        state.selectedVibes.length > 0 ||
        state.showOpenOnly ||
        state.showCafes ||
        state.showLibraries
      )
    }
  },
  actions: {
    setSearchQuery(query) {
      this.searchQuery = query
    },
    toggleVibe(vibe) {
      const index = this.selectedVibes.indexOf(vibe)
      if (index > -1) {
        this.selectedVibes.splice(index, 1)
      } else {
        this.selectedVibes.push(vibe)
      }
    },
    clearVibes() {
      this.selectedVibes = []
    },
    setSortBy(sort) {
      this.sortBy = sort
    },
    toggleOpenOnly() {
      this.showOpenOnly = !this.showOpenOnly
    },
    toggleCafes() {
      this.showCafes = !this.showCafes
    },
    toggleLibraries() {
      this.showLibraries = !this.showLibraries
    },
    clearAllFilters() {
      this.searchQuery = ''
      this.selectedVibes = []
      this.showOpenOnly = false
      this.showCafes = false
      this.showLibraries = false
      this.sortBy = 'rating'
    }
  }
})