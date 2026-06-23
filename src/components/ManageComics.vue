<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Manage Comic</h1>
        <div class="space-y-4">
            <div class="flex flex-col gap-2">
                <label for="title-eng" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Title :</label>
                <textarea type="text" id="title-eng" v-model="title"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title of the poem" required rows="3" />
            </div>

            <div class="flex flex-col gap-2 col-span-3">
                <label for="date" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Issuse
                    Date :
                </label>
                <input type="date" id="date" v-model="date"
                    class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500" />
            </div>

            <div class="flex flex-col items-start gap-2">
                <label class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Images:
                </label>
                <input type="file" accept="image/*" multiple @change="handleImageSelect"
                    class="border border-gray-500 rounded-lg p-2 text-sm text-gray-600" />

                <div class="flex flex-wrap gap-3 mt-2">
                    <div v-for="(logo, index) in selectedImagePreview" :key="index"
                        class="relative w-70 aspect-[0.84] rounded overflow-hidden border border-gray-300">
                        <img :src="logo" class="object-fit w-full h-full" />
                        <button type="button"
                            class="absolute top-1 right-1 bg-black/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                            @click.stop="removeLogo(logo)">
                            ×
                        </button>
                    </div>
                </div>
            </div>




            <div class="pt-6">
                <button @click="uploadPolicy"
                    class="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
                    :disabled="loading">
                    {{ loading ? 'Uploading...' : 'Save' }}
                </button>
            </div>
        </div>


    </div>
</template>

<script setup>
import { onBeforeMount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStrategicStore } from '@/stores/strategicStore';

const route = useRoute();
const strategicStore = useStrategicStore();
// form fields
const title = ref('');
const date = ref('');

const images = ref([]);
const selectedImagePreview = ref([]);

const loading = ref(false)
const isLoaded = ref(false);

const router = useRouter();

onBeforeMount(async () => {
    if (route.params.id) {
        if (!strategicStore.comics.length) {
            await strategicStore.fetchComicsAll();
        }

        let comic = strategicStore.comics.find(com => {
            return com.id === parseInt(route.params.id);
        })

        title.value = comic.title;
        date.value = comic.date;
        selectedImagePreview.value = JSON.parse(comic.images);
        images.value = JSON.parse(comic.images);

    } else {
        isLoaded.value = true;
    }
})

function handleImageSelect(event) {
    const files = Array.from(event.target.files)
    images.value.push(...files)
    selectedImagePreview.value.push(...files.map(file => URL.createObjectURL(file)))
}


function removeLogo(logo) {
    images.value = images.value.filter(log => {
        return log !== logo;
    })
    selectedImagePreview.value = selectedImagePreview.value.filter(log => {
        return log !== logo;
    })
}

async function uploadPolicy() {
    if (!title.value) {
        return
    }

    const formData = new FormData()
    formData.append('title', title.value)
    formData.append('date', date.value)

    if (!route.params.id) {
        if (images.value.length) {
            images.value.forEach((image, index) => {
                formData.append(`images[${index}]`, image);
            })
        }
    } else {
        const existingUrls = images.value.filter(l => typeof l === 'string')
        const newFiles = images.value.filter(l => l instanceof File)
        console.log(newFiles);

        existingUrls.forEach((url, i) => {
            formData.append(`existing_images[${i}]`, url)
        })

        newFiles.forEach((url, i) => {
            formData.append(`images[${i}]`, url)
        })

    }

    try {

        loading.value = true
        if (route.params.id) {
            formData.append('_method', 'PUT');

            await strategicStore.updateComic(route.params.id, formData).then(res => {
                router.push({ name: "ComicList" });
            })
        } else {
            await strategicStore.createComics(formData).then(res => {
                router.push({ name: "ComicList" });
            })
        }
    } catch (err) {
        console.error(err)
    } finally {
        loading.value = false
    }
}

</script>