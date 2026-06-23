<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Manage Statement</h1>
        <div class="space-y-4">

            <div class="flex flex-col gap-2 items-start">
                <label for="date" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Issuse
                    Date :
                </label>
                <input type="date" id="date" v-model="date"
                    class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500" />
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

            <div class="flex flex-col items-start gap-2">
                <label class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Images:
                </label>
                <input type="file" accept="image/*" multiple @change="handleImageSelect"
                    class="border border-gray-500 rounded-lg p-2 text-sm text-gray-600" />

                <div class="grid grid-cols-12 gap-3 mt-2">
                    <div v-for="(logo, index) in selectedImagePreview" :key="index"
                        class="relative col-span-3 aspect-[0.84] rounded overflow-hidden border border-gray-300">
                        <img :src="logo" class="object-fit w-full h-full" />
                        <button type="button"
                            class="absolute top-1 right-1 bg-black/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                            @click.stop="removeImage(logo)">
                            ×
                        </button>
                    </div>
                </div>
            </div>

            <div class="pt-6">
                <button @click="uploadPoster"
                    class="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
                    :disabled="loading">
                    {{ loading ? 'Uploading...' : 'Save' }}
                </button>
            </div>
        </div>


    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStrategicStore } from '@/stores/strategicStore';

const route = useRoute();
const router = useRouter();
const strategicStore = useStrategicStore();

// form fields
const date = ref('');
const images = ref([]);
const selectedImagePreview = ref([]);

const fbMsg = ref("");
const fbEnabled = ref(false);

const loading = ref(false)

onMounted(() => {
    if (route.params.id) {
        let poster = strategicStore.posters.find(pot => {
            return pot.id === parseInt(route.params.id);
        });

        date.value = poster.date;
        images.value = JSON.parse(poster.images);
        selectedImagePreview.value = JSON.parse(poster.images);

    }
})

function handleImageSelect(event) {
    const files = Array.from(event.target.files)
    images.value.push(...files)
    selectedImagePreview.value.push(...files.map(file => URL.createObjectURL(file)))
}


function removeImage(logo) {
    images.value = images.value.filter(log => {
        return log !== logo;
    })
    selectedImagePreview.value = selectedImagePreview.value.filter(log => {
        return log !== logo;
    })
}

async function uploadPoster() {
    if (date.value) {
        const formData = new FormData();

        formData.append('date', date.value);

        loading.value = true;
        if (route.params.id) {

            formData.append('_method', 'PUT');

            const existingUrls = images.value.filter(l => typeof l === 'string')
            const newFiles = images.value.filter(l => l instanceof File)

            existingUrls.forEach((url, i) => {
                formData.append(`existing_images[${i}]`, url)
            })

            newFiles.forEach((url, i) => {
                formData.append(`images[${i}]`, url)
            })

            await strategicStore.editPoster(route.params.id, formData).then(res => {
                loading.value = false;
                if (res.status === 200) {
                    router.push({ name: 'PosterList' });
                }
            })
        } else {

            formData.append('FbEnabled', fbEnabled.value ? 1 : 0);
            formData.append('FbMessage', fbMsg.value);

            images.value.forEach((img, i) => {
                formData.append(`images[${i}]`, img);
            })

            await strategicStore.createPoster(formData).then(res => {
                if (res.status === 200) {
                    loading.value = false;
                    router.push({ name: 'PosterList' });
                }
            }).catch(error => {
                loading.value = false;
            })
        }


    }
}


</script>