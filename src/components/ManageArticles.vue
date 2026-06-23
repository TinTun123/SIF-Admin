<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Manage Articles</h1>
        <div class="space-y-4">
            <div class="flex flex-col gap-2">
                <label for="title-eng"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Article
                    Title English :</label>
                <textarea type="text" id="title-eng" v-model="title_eng"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title (English)" required rows="3" />

            </div>

            <div class="flex flex-col gap-2">
                <label for="title-bur"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Article
                    Title Burmese :</label>
                <textarea type="text" id="title-bur" v-model="title_bur"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title (English)" required rows="3" />

            </div>

            <div class="flex flex-col gap-4">
                <!-- Switch for Facebook post -->
                <div class="flex items-center gap-3">
                    <!-- <img src="/images/logos_facebook.svg" alt=""> -->
                    <button type="button" @click="fbEnabled = !fbEnabled" :class="[
                        'relative inline-flex h-6 w-12 items-center rounded-full transition-colors duration-300 focus:outline-none',
                        fbEnabled ? 'bg-blue-900' : 'bg-gray-300'
                    ]">
                        <span
                            style="background-image: url('/images/logos_facebook.svg'); background-size: cover; background-repeat: no-repeat; background-position: center;"
                            :class="[
                                'inline-block h-4 w-4 transform rounded-full  transition-transform duration-300',
                                fbEnabled ? 'translate-x-6' : 'translate-x-1'
                            ]"></span>
                    </button>
                </div>
                <div class="flex flex-col gap-2">
                    <label for="fbMessage"
                        class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Facebook
                        Caption
                        :</label>
                    <textarea type="text" id="fbMessage" v-model="fbMsg"
                        class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                        placeholder="Caption for Facebook post" required rows="3" />
                </div>
            </div>

            <div class="flex flex-col gap-2">
                <label for="author" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Author
                    :</label>
                <textarea type="text" id="author" v-model="author"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title (English)" required rows="1" />

            </div>
            <div class="flex flex-col gap-2">
                <label for="desc"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Description
                    English:</label>
                <textarea type="text" id="desc" v-model="desc"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title (English)" required rows="3" />

            </div>

            <div class="flex flex-col gap-2">
                <label for="desc"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Description
                    Burmese:</label>
                <textarea type="text" id="desc" v-model="desc_bur"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title (English)" required rows="3" />

            </div>
            <div class="flex flex-col items-start gap-2">
                <label for="story-date" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Publish Date :
                </label>
                <input type="date" id="story-date" v-model="date"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600" required />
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

const route = useRoute();
const strategicStore = useStrategicStore();
// form fields
const title_eng = ref('')
const title_bur = ref('')
const author = ref('');
const desc = ref('');
const desc_bur = ref("");
const date = ref('');
const content_eng = ref("")
const content_bur = ref("")
const coverImage = ref(null) // will store File objects
const coverImagePrevise = ref(null)
const loading = ref(false)
const isLoaded = ref(false);
const router = useRouter();

const fbMsg = ref("");
const fbEnabled = ref(false);

onBeforeMount(async () => {
    if (route.params.id) {
        await strategicStore.fetchArticle(route.params.id).then(res => {
            if (res.status === 200) {
                title_bur.value = res.data.article.title_bur;
                title_eng.value = res.data.article.title_eng;
                date.value = res.data.article.date;
                author.value = res.data.article.author;
                desc.value = res.data.article.description;
                desc_bur.value = res.data.article.description_bur;
                content_eng.value = convertJsonContent(res.data.article.content_eng);
                content_bur.value = convertJsonContent(res.data.article.content_bur);
                coverImagePrevise.value = res.data.article.cover_url;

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
        alert('Title is required!')
        return
    }

    const formData = new FormData()
    formData.append('title_eng', title_eng.value)
    formData.append('title_bur', title_bur.value)
    formData.append('author', author.value)
    formData.append('date', date.value)
    formData.append('description', desc.value)
    formData.append('description_bur', desc_bur.value)
    formData.append('content_eng', JSON.stringify(content_eng.value))
    formData.append('content_bur', JSON.stringify(content_bur.value))

    if (coverImage.value) {
        formData.append("cover_url", coverImage.value);
    }

    try {

        loading.value = true

        if (route.params.id) {
            formData.append('_method', 'PUT');

            await strategicStore.updateArticle(route.params.id, formData).then(res => {
                router.push({ name: "ArticleList" });
            })
        } else {
            formData.append('FbEnabled', fbEnabled.value ? 1 : 0);
            formData.append('FbMessage', fbMsg.value);

            await strategicStore.createArticle(formData).then(res => {
                if (res.status === 200) {
                    router.push({ name: "ArticleList" });
                }

            })
        }
    } catch (err) {
        console.error(err)
    } finally {
        loading.value = false
    }
}

</script>