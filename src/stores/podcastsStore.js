import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { axiosClient } from '../../axios'

export const usePodcastStore = defineStore('podcasts', {
  state: () => ({
    podcasts: [],
    currentPlayingEpi: {},
  }),
  actions: {
    async fetchPodcasts() {},
  },
})
