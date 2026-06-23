<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Manage Podcasts</h1>
        <div class="grid grid-cols-12 gap-4">
            <div class="flex flex-col gap-2 col-span-6">
                <label for="title-eng" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Title :</label>
                <input type="text" id="title-eng" v-model="title"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600"
                    placeholder="Title of the poem" required />
            </div>

            <div class="flex flex-col gap-2 col-span-6">
                <label for="podcaster"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Podcaster
                    :</label>
                <input type="text" id="podcaster" v-model="podcaster"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600"
                    placeholder="Podcaster name" required />

            </div>

            <div class="flex flex-col items-start gap-2 col-span-6">
                <label class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Cover image :
                </label>
                <input type="file" accept="image/*" multiple @change="handleLogoSelect"
                    class="border border-gray-500 rounded-lg p-2 text-sm text-gray-600" />

                <div class="flex justify-start gap-3 mt-2">
                    <div class="w-90 aspect-video rounded overflow-hidden border border-gray-300">
                        <img :src="coverImagePrevise" class="object-cover w-full h-full" />
                    </div>
                </div>
            </div>

            <div class="flex flex-col gap-2 col-span-6">
                <label for="description" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Description :</label>
                <textarea type="text" id="description" v-model="description"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Description" required />
            </div>
        </div>

        <div class="mt-6 flex gap-2">
            <button @click="uploadPolicy"
                class="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-2 py-2 rounded-lg shadow transition cursor-pointer"
                :disabled="loading">
                {{ loading ? 'Saving...' : 'Save' }}
            </button>
            <button @click="deletePodcast"
                class="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-2 py-2 rounded-lg shadow transition cursor-pointer">
                delete
            </button>
        </div>

        <div class="mt-8">
            <h1 class="text-gray-600 text-[24px] mb-12">Episodes : </h1>

            <div @click.stop="addEpisode"
                class="flex justify-center p-2 mt-4 bg-gray-300 rounded-t-lg border-gray-400 cursor-pointer hover:bg-gray-400 transition text-white text-sm font-semibold text-center">
                <h3 class="text-center">+ Add Episode</h3>
            </div>
            <!-- Session dropdown -->
            <div v-for="(epi, index) in episodes" :key="index"
                class="border border-gray-300 bg-transparent cursor-pointer">

                <!-- session header -->
                <div @click="toggleSession(index)" class="flex justify-between items-center text-base p-2">
                    <h3>Episode {{ index + 1 }}</h3>

                    <div class="w-4 h-4" @click.stop="deleteEpisode(epi.id)">
                        <svg class="w-full h-full fill-red-600 hover:fill-red-400 transition" viewBox="0 0 18 22"
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M17 3C17.2652 3 17.5196 3.10536 17.7071 3.29289C17.8946 3.48043 18 3.73478 18 4C18 4.26522 17.8946 4.51957 17.7071 4.70711C17.5196 4.89464 17.2652 5 17 5H16L15.997 5.071L15.064 18.142C15.0281 18.6466 14.8023 19.1188 14.4321 19.4636C14.0619 19.8083 13.5749 20 13.069 20H4.93C4.42414 20 3.93707 19.8083 3.56688 19.4636C3.1967 19.1188 2.97092 18.6466 2.935 18.142L2.002 5.072L2 5H1C0.734784 5 0.48043 4.89464 0.292893 4.70711C0.105357 4.51957 0 4.26522 0 4C0 3.73478 0.105357 3.48043 0.292893 3.29289C0.48043 3.10536 0.734784 3 1 3H17ZM11 0C11.2652 0 11.5196 0.105357 11.7071 0.292893C11.8946 0.48043 12 0.734784 12 1C12 1.26522 11.8946 1.51957 11.7071 1.70711C11.5196 1.89464 11.2652 2 11 2H7C6.73478 2 6.48043 1.89464 6.29289 1.70711C6.10536 1.51957 6 1.26522 6 1C6 0.734784 6.10536 0.48043 6.29289 0.292893C6.48043 0.105357 6.73478 0 7 0H11Z" />
                        </svg>
                    </div>
                </div>


                <!-- Transition content -->
                <transition name="fade-slide" appear>

                    <div v-show="openSessionIndex === index"
                        class="p-2 border-t border-gray-200 grid grid-cols-12 gap-4">
                        <div class="col-span-6 space-y-4">
                            <div class="flex flex-col gap-2">
                                <label :for="'epi_title' + index"
                                    class="text-sm text-white font-semibold border-l-4 pl-2 border-[#F94B65]">Episode
                                    title :</label>
                                <input :id="'epi_title' + index" v-model="epi.title"
                                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-white"
                                    placeholder="Title of the Episode" />
                            </div>

                            <div class="flex flex-col gap-2">
                                <label :for="'epi_no' + index"
                                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Episode
                                    Number :</label>
                                <input :id="'epi_no' + index" v-model="epi.number" type="number"
                                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-white"
                                    placeholder="Episode number" />
                            </div>

                            <div class="flex flex-col gap-2">
                                <label :for="'epi' + index + '_description'"
                                    class="text-sm text-white font-semibold border-l-4 pl-2 border-[#F94B65]">Episode
                                    description:</label>
                                <textarea :id="'epi' + index + '_description'" v-model="epi.description"
                                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-white h-[56px]"
                                    placeholder="Enter description" rows="3" />
                            </div>

                        </div>


                        <div class="flex flex-col col-span-6 gap-2">
                            <label class="text-sm text-white font-semibold border-l-4 pl-2 border-[#F94B65]">
                                Episode video :
                            </label>
                            <div class="flex justify-between gap-4">
                                <input type="file" accept="video/*" multiple @change="handleVideoSelection($event, epi)"
                                    class="border border-gray-500 rounded-lg p-2 text-sm text-white" />
                                <div v-if="epi.duration" class="flex-2 text-white">
                                    <h3>Duration : </h3>
                                    <span class="text-sm font-semibold">{{ epi.duration }}</span>
                                </div>
                            </div>


                            <div class="flex justify-start gap-3 mt-2">
                                <div class="w-full aspect-video rounded overflow-hidden border border-gray-300">
                                    <video v-if="epi.filePreview" :src="epi.filePreview" controls
                                        class="object-cover w-full h-full"></video>
                                </div>

                            </div>
                        </div>
                        <div class="col-span-4">
                            <button @click="uploadEpisode(epi)"
                                class="flex gap-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow transition cursor-pointer"
                                :disabled="loading">
                                <div v-if="progress > 0" class="w-6 h-6">
                                    <svg class="animate-spin" viewBox="0 0 68 68" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path d="M34 8.5C48.0817 8.5 59.5 19.9183 59.5 34" stroke="white"
                                            stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>
                                {{ progress ? `Saving... ${progress}%` : 'Save' }}
                            </button>
                        </div>
                    </div>
                </transition>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onBeforeMount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStrategicStore } from '@/stores/strategicStore';
import { v4 as uuidv4 } from 'uuid';

const route = useRoute();
const strategicStore = useStrategicStore();
// form fields
const title = ref('')
const description = ref("");
const podcaster = ref('');
const episodes = ref([]);
const openSessionIndex = ref("");

const coverImage = ref(null) // will store File objects
const coverImagePrevise = ref(null)

const loading = ref(false)
const progress = ref(0);

const router = useRouter();

onBeforeMount(async () => {
    if (route.params.id) {
        await strategicStore.fetchPodcastsAll().then(res => {
            if (res.status === 200) {
                let podcast = strategicStore.podcasts.find(pod => {
                    return pod.id === parseInt(route.params.id);
                })

                title.value = podcast.title;
                description.value = podcast.description;
                podcaster.value = podcast.podcaster;
                coverImagePrevise.value = podcast.cover_url;
                episodes.value = podcast.episodes.map(epi => {
                    epi.filePreview = epi.fileURL;
                    return epi;
                });

            }
        });
    } else {

    }
})

function addEpisode() {
    episodes.value.push({
        id: uuidv4(),
        title: "",
        fileURL: "",
        filePreview: "",
        number: "",
        description: "",
        duration: null
    })
}

function toggleSession(index) {
    openSessionIndex.value = openSessionIndex.value === index ? null : index
}


function handleLogoSelect(event) {
    const file = event.target.files[0]
    if (!file) return

    if (coverImagePrevise.value) {
        URL.revokeObjectURL(coverImagePrevise.value)
    }

    coverImage.value = file
    coverImagePrevise.value = URL.createObjectURL(file)
}

function handleVideoSelection(event, epi) {

    const file = event.target.files[0]

    if (!file) return
    console.log(file);

    // Revoke previous preview to free memory
    if (epi.filePreview) {
        URL.revokeObjectURL(epi.filePreview)
    }

    epi.fileURL = file
    epi.filePreview = URL.createObjectURL(file)

    // Create a temporary video element (not added to DOM)
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.src = epi.filePreview;

    // Wait for video metadata to load to get duration
    video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);

        const totalSeconds = video.duration;
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = Math.round(totalSeconds % 60);

        // Format as "## mins ## secs"
        epi.duration = `${minutes} mins ${seconds} secs`;
        console.log('Video duration:', epi.duration);
    };

    // Optional: handle error
    video.onerror = () => {
        console.error('Failed to load video metadata');
    };

}

async function uploadEpisode(epi) {

    if (route.params.id) {

        let podcastIndex = strategicStore.podcasts.findIndex(pod => {
            return pod.id === parseInt(route.params.id);

        })

        let episode = null;
        episode = strategicStore.podcasts[podcastIndex].episodes.find(episode => {
            return epi.id && episode.id === epi.id;
        });

        progress.value = 0;
        const formData = new FormData();

        formData.append('title', epi.title);
        formData.append('description', epi.description);
        formData.append('number', epi.number);
        formData.append('duration', epi.duration);

        if (epi.fileURL instanceof File) {
            formData.append('fileURL', epi.fileURL);
        }

        if (episode && episode.title) {

            //Editing the episode
            formData.append('_method', 'PUT');
            await strategicStore.editEpisode(route.params.id, epi.id, formData, (event) => {
                if (event.total) {
                    progress.value = Math.round((event.loaded * 100) / event.total)
                }
            }).then(res => {
                progress.value = 0;
                return;
            })

        } else {

            // Creating new episode
            await strategicStore.cerateEpisode(route.params.id, formData, (event) => {
                if (event.total) {
                    progress.value = Math.round((event.loaded * 100) / event.total)
                }
            }).then(res => {
                progress.value = 0;
                return;
            }).catch(error => {
                progress.value = 0;
            })

        }

    } else {
        alert("Please create a podcast first.")
    }

}

async function deletePodcast() {
    if (route.params.id) {
        await strategicStore.deletePodcast(route.params.id).then(res => {
            if (res.status === 200) {
                router.push({ name: 'PodcastsList' })
            }
        })
    }

}

async function deleteEpisode(episodeId) {
    if (route.params.id) {
        let podcastIndex = strategicStore.podcasts.findIndex(pod => {
            return pod.id === parseInt(route.params.id);

        })

        let episode = null;

        episode = strategicStore.podcasts[podcastIndex].episodes.find(episode => {
            return episode.id === episodeId;
        });

        if (episode) {
            await strategicStore.deleteEpisode(route.params.id, episodeId).then(res => {
                if (res.status === 200) {
                    let episodeIndex = episodes.value.findIndex(epi => {
                        return epi.id === episodeId
                    });
                    episodes.value.splice(episodeIndex, 1);
                }

            })
        } else {
            let episodeIndex = episodes.value.findIndex(epi => {
                return epi.id === episodeId
            });
            episodes.value.splice(episodeIndex, 1);
        }

    }
}

async function uploadPolicy() {
    if (!title.value) {
        alert('Title is required!')
        return
    }

    const formData = new FormData()
    formData.append('title', title.value)
    formData.append('podcaster', podcaster.value)
    formData.append('description', description.value)

    if (coverImage.value) {
        formData.append("cover_url", coverImage.value);
    }

    try {

        loading.value = true

        if (route.params.id) {
            formData.append('_method', 'PUT');

            await strategicStore.editPodcast(route.params.id, formData).then(res => {
                router.push({ name: "PodcastsList" });
            })
        } else {
            await strategicStore.ceratePodcast(formData, (event) => {
                if (event.total) {
                    progress.value = Math.round((event.loaded * 100) / event.total)
                }
            }).then(res => {
                router.push({ name: "PodcastsList" });
            })
        }
    } catch (err) {
        console.error(err)
    } finally {
        loading.value = false
    }
}

</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
    transition: all 0.1s;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
    opacity: 0;
    transform: translateY(-10px);
    max-height: 0;
}

.fade-slide-enter-to,
.fade-slide-leave-from {
    opacity: 1;
    transform: translateY(0);
    max-height: 1000px;
    /* Enough to fit the content */
}
</style>