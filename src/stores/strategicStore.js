import { defineStore } from 'pinia'
import { axiosClient } from '../../axios'

// Poem title, author, cover_url, poem
// Comic -> date, title, array of image url
// Music -> vid_url, title, tags, links [youtube, telegram, facebook]
// Statement -> title, date, orgs [organization], images [statement images]

export const useStrategicStore = defineStore('strategics', {
  state: () => ({
    courses: [],
    stories: [],
    movements: [],
    articles: [],
    statements: [],
    poems: [],
    musics: [],
    comics: [],
    interviews: [],
    podcasts: [],
    posters: [],
  }),
  actions: {
    async fetchCourses() {
      await axiosClient.get('/courses').then((res) => {
        if (res.status === 200) {
          this.courses = res.data
          return this.courses
        }
      })
    },
    async fetchSessionsData(courseId) {
      return await axiosClient.get(`/courses/sessions/${courseId}`).then((res) => {
        return res
      })
    },
    async fetchSession(sessionID) {
      return await axiosClient.get(`/sessions/${sessionID}`).then((res) => {
        return res
      })
    },
    async fetchSessionAll(courseId) {
      return await axiosClient.get(`sessions/all/${courseId}`).then((res) => {
        if (res.status === 200) {
          return res
        }
      })
    },
    async fetchSubSessionsData(sessionId) {
      return await axiosClient.get(`sessions/subSession/${sessionId}`).then((res) => {
        return res
      })
    },
    async fetchSubSession(subsessionID) {
      return await axiosClient.get(`/subsessions/${subsessionID}`).then((res) => {
        return res
      })
    },
    async fetchSubsessionAll(sessionId) {
      return await axiosClient.get(`/subsessions/all/${sessionId}`).then((res) => {
        if (res.status === 200) {
          return res
        }
      })
    },
    async fetchStoryAll() {
      return await axiosClient.get('stories').then((res) => {
        if (res.status === 200) {
          this.stories = res.data.stories
        }
        return res
      })
    },
    async fetchStory(id) {
      return await axiosClient.get(`stories/${id}`).then((res) => {
        if (res.status === 200) {
          return res
        }
      })
    },
    async createStory(formData) {
      return await axiosClient
        .post('stories', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        .then((res) => {
          this.stories.push(res.data.story)
          return res
        })
    },
    async updateStory(storyId, formData) {
      return await axiosClient.post(`stories/${storyId}`, formData).then((res) => {
        if (res.status === 200) {
          let story = this.stories.findIndex((sto) => {
            return sto.id === parseInt(storyId)
          })
          this.stories[story] = res.data.story
          return res
        }
      })
    },
    async deleteStory(storyId) {
      return await axiosClient.delete(`stories/${storyId}`).then((res) => {
        if (res.status === 200) {
          let index = this.stories.findIndex((sto) => {
            return sto.id === parseInt(storyId)
          })

          this.stories.splice(index, 1)
        }
      })
    },
    async createMovement(formData) {
      return await axiosClient
        .post('movements', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        .then((res) => {
          this.movements.push(res.data.movement)
          return res
        })
    },
    async fetchMovementAll() {
      return await axiosClient.get('movements').then((res) => {
        if (res.status === 200) {
          this.movements = res.data.movements
        }
        return res
      })
    },
    async fetchMovement(id) {
      return await axiosClient.get(`movements/${id}`).then((res) => {
        if (res.status === 200) {
          return res
        }
      })
    },
    async updateMovement(movementId, formData) {
      return await axiosClient.post(`movements/${movementId}`, formData).then((res) => {
        if (res.status === 200) {
          let movement = this.movements.findIndex((sto) => {
            return sto.id === parseInt(movementId)
          })
          this.movements[movement] = res.data.movement
          return res
        }
      })
    },
    async deleteMovement(moveId) {
      return await axiosClient.delete(`movements/${moveId}`).then((res) => {
        if (res.status === 200) {
          let index = this.movements.findIndex((move) => {
            return move.id === parseInt(moveId)
          })

          this.movements.splice(index, 1)
        }
      })
    },
    async createArticle(formData) {
      return await axiosClient
        .post('articles', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        .then((res) => {
          this.articles.push(res.data.article)
          return res
        })
    },
    async updateArticle(articleId, formData) {
      return await axiosClient.post(`articles/${articleId}`, formData).then((res) => {
        if (res.status === 200) {
          let article = this.articles.findIndex((sto) => {
            return sto.id === parseInt(articleId)
          })
          this.articles[article] = res.data.article

          return res
        }
      })
    },
    async fetchArticleAll() {
      return await axiosClient.get('articles').then((res) => {
        if (res.status === 200) {
          this.articles = res.data.articles
        }
        return res
      })
    },
    async fetchArticle(id) {
      return await axiosClient.get(`articles/${id}`).then((res) => {
        if (res.status === 200) {
          return res
        }
      })
    },
    async deleteArticle(artId) {
      return await axiosClient.delete(`articles/${artId}`).then((res) => {
        if (res.status === 200) {
          let index = this.articles.findIndex((art) => {
            return art.id === parseInt(artId)
          })

          this.articles.splice(index, 1)
        }
      })
    },
    async ceratePoem(date) {
      return await axiosClient.post(`poems`, date).then((res) => {
        if (res.status === 200) {
          this.poems.push(res.data.poem)
          return res
        }
      })
    },
    async fetchPoemAll() {
      return await axiosClient.get('poems').then((res) => {
        if (res.status === 200) {
          console.log(this.poems)

          this.poems = res.data.poems
        }

        return res
      })
    },
    async updatePoem(poemId, formData) {
      return await axiosClient.post(`poems/${poemId}`, formData).then((res) => {
        if (res.status === 200) {
          let Poemindex = this.poems.findIndex((sto) => {
            return sto.id === parseInt(poemId)
          })

          this.poems[Poemindex] = res.data.poem

          return res
        }
      })
    },
    async deletePoem(poemId) {
      return await axiosClient.delete(`poems/${poemId}`).then((res) => {
        if (res.status === 200) {
          let index = this.poems.findIndex((art) => {
            return art.id === parseInt(poemId)
          })

          this.poems.splice(index, 1)
        }
      })
    },
    async createMusic(formData, trackProgress) {
      return await axiosClient
        .post('musics', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
          onUploadProgress: (event) => {
            trackProgress(event)
          },
        })
        .then((res) => {
          this.musics.push(res.data.music)
          return res
        })
    },
    async updateMusic(musicId, formData, trackProgress) {
      return await axiosClient
        .post(`musics/${musicId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
          onUploadProgress: (event) => {
            trackProgress(event)
          },
        })
        .then((res) => {
          if (res.status === 200) {
            let musicIndex = this.musics.findIndex((sto) => {
              return sto.id === parseInt(musicId)
            })

            this.musics[musicIndex] = res.data.music
            return res
          }
        })
    },
    async fetchMusicAll() {
      return await axiosClient.get('musics').then((res) => {
        if (res.status === 200) {
          this.musics = res.data.musics
        }

        return res
      })
    },
    async deleteMusic(musicId) {
      return await axiosClient.delete(`musics/${musicId}`).then((res) => {
        if (res.status === 200) {
          let index = this.musics.findIndex((art) => {
            return art.id === parseInt(musicId)
          })

          this.musics.splice(index, 1)
        }
      })
    },
    async createComics(data) {
      return await axiosClient.post('comics', data).then((res) => {
        if (res.status === 200) {
          this.comics.push(res.data.comic)
        }
      })
    },
    async fetchComicsAll() {
      return await axiosClient.get('comics').then((res) => {
        if (res.status === 200) {
          this.comics = res.data.comics
        }

        return res
      })
    },
    async updateComic(id, data) {
      return await axiosClient.post(`comics/${id}`, data).then((res) => {
        if (res.status === 200) {
          let comic = this.comics.findIndex((sto) => {
            return sto.id === parseInt(id)
          })
          this.comics[comic] = res.data.comic
          return res
        }
      })
    },
    async deleteComic(comicId) {
      return await axiosClient.delete(`comics/${comicId}`).then((res) => {
        if (res.status === 200) {
          let index = this.comics.findIndex((art) => {
            return art.id === parseInt(comicId)
          })

          this.comics.splice(index, 1)
        }
      })
    },
    async cerateStatement(date) {
      return await axiosClient.post(`statements`, date).then((res) => {
        if (res.status === 200) {
          this.statements.push(res.data.statement)
          return res
        }
      })
    },
    async fetchStatementAll() {
      return await axiosClient
        .get('statements', {
          headers: {
            'Cache-Control': 'no-cache', // 🔹 Force revalidation
            Pragma: 'no-cache',
            Expires: '0',
          },
        })
        .then((res) => {
          if (res.status === 200) {
            this.statements = res.data.statements
          }
          return res
        })
    },
    async updateStatement(id, data) {
      return await axiosClient.post(`statements/${id}`, data).then((res) => {
        if (res.status === 200) {
          let statement = this.statements.findIndex((sto) => {
            return sto.id === parseInt(id)
          })
          this.statements[statement] = res.data.statement
          return res
        }
      })
    },
    async deleteStatement(statementId) {
      return await axiosClient.delete(`statements/${statementId}`).then((res) => {
        if (res.status === 200) {
          let index = this.statements.findIndex((art) => {
            return art.id === parseInt(statementId)
          })

          this.statements.splice(index, 1)
        }
      })
    },
    async cerateInterview(date, trackProgress) {
      return await axiosClient
        .post(`interviews`, date, {
          onUploadProgress: (event) => {
            trackProgress(event)
          },
        })
        .then((res) => {
          if (res.status === 200) {
            this.interviews.push(res.data.interview)
            return res
          }
        })
    },
    async updateInterview(id, data, trackingProgress) {
      return await axiosClient
        .post(`interviews/${id}`, data, {
          onUploadProgress: (event) => {
            trackingProgress(event)
          },
        })
        .then((res) => {
          if (res.status === 200) {
            let interview = this.interviews.findIndex((sto) => {
              return sto.id === parseInt(id)
            })
            this.interviews[interview] = res.data.interview
            return res
          }
        })
    },
    async fetchInterviewAll() {
      return await axiosClient.get('interviews').then((res) => {
        if (res.status === 200) {
          this.interviews = res.data.interviews
        }
        return res
      })
    },
    async deleteInterview(interviewId) {
      return await axiosClient.delete(`interviews/${interviewId}`).then((res) => {
        if (res.status === 200) {
          let index = this.interviews.findIndex((pod) => {
            return pod.id === parseInt(interviewId)
          })
          this.interviews.splice(index, 1)
          return res
        }
      })
    },
    async ceratePodcast(date, trackProgress) {
      return await axiosClient
        .post(`podcasts`, date, {
          onUploadProgress: (event) => {
            trackProgress(event)
          },
        })
        .then((res) => {
          if (res.status === 200) {
            this.podcasts.push(res.data.podcast)
            return res
          }
        })
    },
    async editPodcast(podcastId, data) {
      return await axiosClient.post(`podcasts/${podcastId}`, data).then((res) => {
        if (res.status === 200) {
          let index = this.podcasts.findIndex((pod) => {
            return pod.id === parseInt(podcastId)
          })

          this.podcasts[index] = res.data.podcast
        }
      })
    },
    async deletePodcast(podcastId) {
      return await axiosClient.delete(`podcasts/${podcastId}`).then((res) => {
        if (res.status === 200) {
          let index = this.podcasts.findIndex((pod) => {
            return pod.id === parseInt(podcastId)
          })
          this.podcasts.splice(index, 1)
          return res
        }
      })
    },
    async editEpisode(podcastId, episodeId, data, trackingProgress) {
      return await axiosClient
        .post(`podcast/episodes/${episodeId}`, data, {
          onUploadProgress: (event) => {
            trackingProgress(event)
          },
        })
        .then((res) => {
          if (res.status === 200) {
            let index = this.podcasts.findIndex((pod) => {
              return pod.id === parseInt(podcastId)
            })
            let episodeIndex = this.podcasts[index].episodes.findIndex((epi) => {
              return epi.id === res.data.episode.id
            })

            this.podcasts[index].episodes[episodeIndex] = res.data.episode

            return res
          }
        })
    },
    async cerateEpisode(podcastId, date, trackProgress) {
      return await axiosClient
        .post(`podcast/${podcastId}/episodes`, date, {
          onUploadProgress: (event) => {
            trackProgress(event)
          },
        })
        .then((res) => {
          if (res.status === 200) {
            let index = this.podcasts.findIndex((pod) => {
              return pod.id === parseInt(podcastId)
            })
            this.podcasts[index].episodes.push(res.data.episode)
            return res
          }
        })
    },
    async deleteEpisode(podcastId, episodeId) {
      return await axiosClient.delete(`episodes/${episodeId}`).then((res) => {
        if (res.status === 200) {
          let index = this.podcasts.findIndex((pod) => {
            return pod.id === parseInt(podcastId)
          })
          let epiIdex = this.podcasts[index].episodes.findIndex((epi) => {
            return epi.id === episodeId
          })

          this.podcasts[index].episodes.splice(epiIdex, 1)
          return res
        }
      })
    },
    async fetchPodcastsAll() {
      return await axiosClient.get('podcasts').then((res) => {
        if (res.status === 200) {
          this.podcasts = res.data.podcasts
        }
        return res
      })
    },

    async createPoster(data) {
      return await axiosClient.post('posters', data).then((res) => {
        if (res.status === 200) {
          this.posters.push(res.data.poster)
          console.log(this.posters)

          return res
        }
      })
    },
    async deletePoster(posterId) {
      return await axiosClient.delete(`posters/${posterId}`).then((res) => {
        if (res.status === 200) {
          let index = this.posters.findIndex((pod) => {
            return pod.id === parseInt(posterId)
          })
          this.posters.splice(index, 1)
          return res
        }
      })
    },
    async editPoster(posterId, data) {
      return await axiosClient.post(`posters/${posterId}`, data).then((res) => {
        if (res.status === 200) {
          let index = this.posters.findIndex((pod) => {
            return pod.id === parseInt(posterId)
          })
          this.posters[index] = res.data.poster
          return res
        }
      })
    },
    async fetchPosterAll() {
      return await axiosClient.get('posters').then((res) => {
        if (res.status === 200) {
          this.posters = res.data.posters
        }
        return res
      })
    },
  },
})
