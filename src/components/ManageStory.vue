<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Manage Story</h1>
        <div class="space-y-4">
            <div class="flex flex-col gap-2">
                <label for="title-eng"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Story
                    Title English :</label>
                <textarea type="text" id="title-eng" v-model="title_eng"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title of the policy paper (English)" required rows="3" />

            </div>

            <div class="flex flex-col gap-2">
                <label for="title-bur"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Story
                    Title Burmese :</label>
                <textarea type="text" id="title-bur" v-model="title_bur"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title of the policy paper (English)" required rows="3" />

            </div>

            <div class="flex flex-col gap-2">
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

            <div class="flex flex-col gap-2">
                <label for="content-eng"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Body
                    Content English:
                </label>
                <editor v-if="isLoaded" key="story_content_eng" v-model="content_eng" />
            </div>

            <div class="flex flex-col gap-2">
                <label for="content-eng"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Body
                    Content Burmese:
                </label>
                <editor v-if="isLoaded" key="story_content_bur" v-model="content_bur" />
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
import Editor from '@/components/editor.vue'
import { onBeforeMount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { convertJsonContent } from '@/composible/convertJsonContent';
import { useStrategicStore } from '@/stores/strategicStore';
import { axiosClient } from '../../axios';

const route = useRoute();
const strategicStore = useStrategicStore();
// form fields
const title_eng = ref('')
const title_bur = ref('')
const content_eng = ref("")
const content_bur = ref("")
const coverImage = ref(null) // will store File objects
const coverImagePrevise = ref(null)
const loading = ref(false)
const isLoaded = ref(false);
const router = useRouter();

onBeforeMount(async () => {
    if (route.params.id) {
        await strategicStore.fetchStory(route.params.id).then(res => {
            if (res.status === 200) {
                title_bur.value = res.data.story.title_bur;
                title_eng.value = res.data.story.title_eng;
                content_eng.value = convertJsonContent(res.data.story.content_eng);
                content_bur.value = convertJsonContent(res.data.story.content_bur);
                coverImagePrevise.value = res.data.story.cover_url;

                isLoaded.value = true
            }
        })
    } else {
        isLoaded.value = true;
    }
})


function handleLogoSelect(event) {
    const file = event.target.files[0]
    if (!file) return

    if (coverImagePrevise.value) {
        URL.revokeObjectURL(coverImagePrevise.value)
    }

    coverImage.value = file
    coverImagePrevise.value = URL.createObjectURL(file)
}

async function uploadPolicy() {
    if (!title_eng.value) {
        alert('Story Title is required!')
        return
    }

    const formData = new FormData()
    formData.append('title_eng', title_eng.value)
    formData.append('title_bur', title_bur.value)
    formData.append('content_eng', JSON.stringify(content_eng.value))
    formData.append('content_bur', JSON.stringify(content_bur.value))
    if (coverImage.value) {
        formData.append("cover_url", coverImage.value);
    }

    try {

        loading.value = true

        if (route.params.id) {
            formData.append('_method', 'PUT');

            await strategicStore.updateStory(route.params.id, formData).then(res => {
                router.push({ name: "StoryList" });
            })
        } else {
            await strategicStore.createStory(formData).then(res => {
                router.push({ name: "StoryList" });
            })
        }
    } catch (err) {
        console.error(err)
    } finally {
        loading.value = false
    }
}

</script>