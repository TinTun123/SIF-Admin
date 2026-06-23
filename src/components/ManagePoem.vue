<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Manage Poems</h1>
        <div class="space-y-4">
            <div class="flex flex-col gap-2">
                <label for="title-eng" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Title :</label>
                <textarea type="text" id="title-eng" v-model="title"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title of the poem" required rows="3" />
            </div>

            <div class="flex flex-col gap-2">
                <label for="author" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Author
                    :</label>
                <input type="text" id="author" v-model="author"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Author name" required />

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
                <label for="passage" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Passage :</label>
                <textarea type="text" id="passage" v-model="poem"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Passage" required />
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
const title = ref('')
const poem = ref("");
const author = ref('');

const coverImage = ref(null) // will store File objects
const coverImagePrevise = ref(null)

const loading = ref(false)
const isLoaded = ref(false);

const router = useRouter();

onBeforeMount(async () => {
    if (route.params.id) {
        if (strategicStore.poems.length === 0) {
            await strategicStore.fetchPoemAll();
        }

        let data = strategicStore.poems.find(poe => {
            return poe.id === parseInt(route.params.id);
        })

        title.value = data.title;
        author.value = data.author;
        poem.value = data.passage;
        coverImagePrevise.value = data.cover_url;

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

    if (!title.value) {
        alert('Title is required!')
        return
    }

    const formData = new FormData()
    formData.append('title', title.value)
    formData.append('author', author.value)
    formData.append('passage', poem.value)

    if (coverImage.value) {
        formData.append("cover_url", coverImage.value);
    }

    try {

        loading.value = true

        if (route.params.id) {
            formData.append('_method', 'PUT');

            await strategicStore.updatePoem(route.params.id, formData).then(res => {
                router.push({ name: "PoemList" });
            })
        } else {
            await strategicStore.ceratePoem(formData).then(res => {
                console.log(formData);

                router.push({ name: "PoemList" });
            })
        }
    } catch (err) {
        console.error(err)
    } finally {
        loading.value = false
    }
}

</script>