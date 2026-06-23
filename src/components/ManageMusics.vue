<template>
  <div class="mx-12 my-12">
    <h1 class="text-gray-600 text-[24px] mb-12">Manage Videos</h1>
    <div class="space-y-4">
      <div class="flex flex-col gap-2">
        <label
          for="title-eng"
          class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]"
        >
          Title :</label
        >
        <textarea
          type="text"
          id="title-eng"
          v-model="title"
          class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
          placeholder="Title of the poem"
          required
          rows="3"
        />
      </div>
      <div class="flex flex-col gap-4">
        <!-- Switch for Facebook post -->
        <div class="flex items-center gap-3">
          <!-- <img src="/images/logos_facebook.svg" alt=""> -->
          <button
            type="button"
            @click="YTEnabled = !YTEnabled"
            :class="[
              'relative inline-flex h-6 w-12 items-center rounded-full transition-colors duration-300 focus:outline-none',
              YTEnabled ? 'bg-[#FF0033]' : 'bg-gray-300',
            ]"
          >
            <span
              style="
                background-image: url('/images/youtube-icon.svg');
                background-size: cover;
                background-repeat: no-repeat;
                background-position: center;
              "
              :class="[
                'inline-block h-4 w-6 transform rounded-full  transition-transform duration-300',
                YTEnabled ? 'translate-x-6' : 'translate-x-1',
              ]"
            ></span>
          </button>
        </div>
        <Transition name="appear">
          <div v-if="YTEnabled" class="flex flex-col gap-2">
            <label
              for="fbMessage"
              class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]"
              >Youtube Description :</label
            >
            <textarea
              type="text"
              id="fbMessage"
              v-model="YTMsg"
              class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
              placeholder="Caption for Facebook post"
              required
              rows="3"
            />
          </div>
        </Transition>
      </div>

      <div class="flex flex-col gap-4">
        <!-- Switch for Facebook post -->
        <div class="flex items-center gap-3">
          <!-- <img src="/images/logos_facebook.svg" alt=""> -->
          <button
            type="button"
            @click="fbEnabled = !fbEnabled"
            :class="[
              'relative inline-flex h-6 w-12 items-center rounded-full transition-colors duration-300 focus:outline-none',
              fbEnabled ? 'bg-blue-900' : 'bg-gray-300',
            ]"
          >
            <span
              style="
                background-image: url('/images/logos_facebook.svg');
                background-size: cover;
                background-repeat: no-repeat;
                background-position: center;
              "
              :class="[
                'inline-block h-4 w-4 transform rounded-full  transition-transform duration-300',
                fbEnabled ? 'translate-x-6' : 'translate-x-1',
              ]"
            ></span>
          </button>
        </div>
        <Transition name="appear">
          <div v-if="fbEnabled" class="flex flex-col gap-2">
            <label
              for="fbMessage"
              class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]"
              >Facebook Caption :</label
            >
            <textarea
              type="text"
              id="fbMessage"
              v-model="fbMsg"
              class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
              placeholder="Caption for Facebook post"
              required
              rows="3"
            />
          </div>
        </Transition>
      </div>

      <div class="flex flex-col gap-2">
        <label class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
          Video :
        </label>
        <input
          type="file"
          accept="video/*"
          multiple
          @change="handleVideoSelection"
          class="border border-gray-500 rounded-lg p-2 text-sm text-gray-600"
        />

        <div class="flex justify-start gap-3 mt-2">
          <div class="w-90 aspect-video rounded overflow-hidden border border-gray-300">
            <video
              v-if="videoFilePreview"
              :src="videoFilePreview"
              controls
              class="object-cover w-full h-full"
            ></video>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-12 gap-4 w-full">
        <div class="col-span-6">
          <div class="flex flex-col gap-2 items-start">
            <label
              for="tags"
              class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]"
              >Tags :
            </label>
            <div class="flex gap-2">
              <input
                type="text"
                v-model="tag"
                placeholder="tags"
                id="tags"
                class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500"
              />
              <button
                @click.stop="addTag"
                class="border border-[#F94B65] rounded-lg px-4 py-2 hover:bg-[#F94B65] hover:text-white transition cursor-pointer active:bg-[#F94B65]/70"
              >
                Add
              </button>
            </div>
            <div class="flex gap-2">
              <div
                v-for="(org, index) in tags"
                class="flex gap-2 items-center bg-gray-800 px-2 py-2 rounded-full"
              >
                <span class="text-sm text-white font-semibold">{{ org }}</span>
                <div class="w-4 h-4 group cursor-pointer" @click.stop="tags.splice(index, 1)">
                  <svg
                    class="w-full h-full"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="0.5"
                      y="0.5"
                      width="15"
                      height="15"
                      rx="7.5"
                      class="stroke-white group-hover:stroke-gray-300"
                    />
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M4.98245 4.16041C4.87468 4.05632 4.73033 3.99872 4.58051 4.00002C4.43068 4.00132 4.28736 4.06142 4.18141 4.16737C4.07546 4.27332 4.01537 4.41664 4.01407 4.56646C4.01276 4.71629 4.07036 4.86063 4.17445 4.96841L7.19902 7.99298L4.17445 11.0175C4.11987 11.0703 4.07634 11.1333 4.04639 11.203C4.01644 11.2727 4.00068 11.3477 4.00002 11.4236C3.99936 11.4995 4.01382 11.5747 4.04255 11.645C4.07128 11.7152 4.11371 11.779 4.16737 11.8326C4.22102 11.8863 4.28482 11.9287 4.35505 11.9574C4.42527 11.9862 4.50052 12.0006 4.57639 12C4.65227 11.9993 4.72725 11.9836 4.79697 11.9536C4.86668 11.9237 4.92974 11.8801 4.98245 11.8255L8.00702 8.80098L11.0316 11.8255C11.1394 11.9296 11.2837 11.9872 11.4335 11.9859C11.5834 11.9846 11.7267 11.9245 11.8326 11.8186C11.9386 11.7126 11.9987 11.5693 12 11.4195C12.0013 11.2697 11.9437 11.1253 11.8396 11.0175L8.81502 7.99298L11.8396 4.96841C11.9437 4.86063 12.0013 4.71629 12 4.56646C11.9987 4.41664 11.9386 4.27332 11.8326 4.16737C11.7267 4.06142 11.5834 4.00132 11.4335 4.00002C11.2837 3.99872 11.1394 4.05632 11.0316 4.16041L8.00702 7.18498L4.98245 4.16041Z"
                      class="fill-white group-hover:fill-gray-300"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-2 items-start">
            <label
              for="date"
              class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]"
            >
              Date :
            </label>
            <input
              type="date"
              id="date"
              v-model="date"
              class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500"
            />
          </div>
        </div>
      </div>

      <div class="pt-6">
        <button
          @click="uploadPolicy"
          class="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
          :disabled="loading"
        >
          {{ loading ? 'Uploading...' : 'Save' }} {{ progress ? `${progress}%` : '' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeMount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStrategicStore } from '@/stores/strategicStore'

const route = useRoute()
const strategicStore = useStrategicStore()

// form fields
const title = ref('')
const tag = ref('')
const tags = ref([])
const links = ref({
  youtube: '',
  telegram: '',
  facebook: '',
})
const date = ref('')

const videoFile = ref(null) // will store File objects
const videoFilePreview = ref(null)

const fbMsg = ref('')
const fbEnabled = ref(false)

const YTMsg = ref('')
const YTEnabled = ref(false)

const progress = ref(0)
const loading = ref(false)

const router = useRouter()

onBeforeMount(async () => {
  if (route.params.id) {
    if (!strategicStore.musics.length) {
      await strategicStore.fetchMusicAll()
    }

    let music = strategicStore.musics.find((mus) => {
      return mus.id === parseInt(route.params.id)
    })

    title.value = music.title
    tags.value = JSON.parse(music.tags)
    links.value = JSON.parse(music.links)
    date.value = music.date
    videoFilePreview.value = music.file_url
  } else {
  }
})

function addTag() {
  if (tag.value) {
    tags.value.push(tag.value)
    tag.value = ''
  }
}

function handleVideoSelection(event) {
  const file = event.target.files[0]
  if (!file) return

  // Revoke previous preview to free memory
  if (videoFilePreview.value) {
    URL.revokeObjectURL(videoFilePreview.value)
  }

  videoFile.value = file
  videoFilePreview.value = URL.createObjectURL(file)

  // Optional: if you want to immediately upload
  // uploadVideo(file)
}

async function uploadPolicy() {
  if (!title.value) {
    alert('Title is required!')
    return
  }

  const formData = new FormData()
  formData.append('title', title.value)
  formData.append('date', date.value)
  formData.append('tags', JSON.stringify(tags.value))

  if (videoFile.value) {
    formData.append('file_url', videoFile.value)

    const thumbnailBlob = await generateThumbnail(videoFile.value)
    formData.append('thumbnail', thumbnailBlob, 'thumbnail.jpg')
  }

  try {
    loading.value = true

    if (route.params.id) {
      formData.append('_method', 'PUT')

      await strategicStore
        .updateMusic(route.params.id, formData, (event) => {
          if (event.total) {
            console.log(event.total)
            progress.value = Math.round((event.loaded * 100) / event.total)
          }
        })
        .then((res) => {
          router.push({ name: 'MusicList' })
        })
    } else {
      formData.append('FbEnabled', fbEnabled.value ? 1 : 0)
      formData.append('FbMessage', fbMsg.value)

      formData.append('YouTubeEnabled', YTEnabled.value ? 1 : 0)
      formData.append('YouTubeDesc', YTMsg.value)

      await strategicStore
        .createMusic(formData, (event) => {
          if (event.total) {
            console.log(event.total)
            progress.value = Math.round((event.loaded * 100) / event.total)
          }
        })
        .then((res) => {
          router.push({ name: 'MusicList' })
        })
    }
  } catch (err) {
    loading.value = false
    alert(err.message)
    console.error(err)
  } finally {
    loading.value = false
  }
}

async function generateThumbnail(videoFile) {
  return new Promise((resolve, reject) => {
    const videoElement = document.createElement('video')
    videoElement.src = URL.createObjectURL(videoFile)
    videoElement.crossOrigin = 'anonymous'
    videoElement.muted = true // required for autoplay

    videoElement.addEventListener('loadeddata', () => {
      // Seek to 5 seconds or fallback to 1 second
      videoElement.currentTime = 3
    })

    videoElement.addEventListener('seeked', () => {
      const canvas = document.createElement('canvas')
      canvas.width = 480
      canvas.height = 270

      const ctx = canvas.getContext('2d')
      ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height)

      canvas.toBlob(
        (blob) => {
          resolve(blob)
        },
        'image/jpeg',
        0.8,
      )
    })

    videoElement.onerror = () => reject('Error generating thumbnail')
  })
}
</script>

<style scoped>
.appear-enter-active,
.appear-leave-active {
  transition: opacity 0.5s ease;
}

.appear-enter-from,
.appear-leave-to {
  opacity: 0;
}
</style>
