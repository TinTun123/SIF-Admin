<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Manage Statement</h1>
        <div class="space-y-4">
            <div class="flex flex-col gap-2">
                <label for="title-eng" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Title :</label>
                <textarea type="text" id="title-eng" v-model="title"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title of the poem" required rows="3" />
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

            <div class="flex flex-col gap-2 col-span-3">
                <label for="date" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Issuse
                    Date :
                </label>
                <input type="date" id="date" v-model="date"
                    class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500" />
            </div>

            <div class="flex flex-col gap-2 items-start">
                <label for="orgs"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Organizations :
                </label>
                <div class="flex gap-2">
                    <input type="text" v-model="org" placeholder="Enter Orgs" id="orgs"
                        class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500">
                    <button @click.stop="addOrg"
                        class="border border-[#F94B65] rounded-lg px-4 py-2 hover:bg-[#F94B65] hover:text-white transition cursor-pointer active:bg-[#F94B65]/70">Add</button>
                </div>
                <div class="flex gap-2">
                    <div v-for="(org, index) in orgs"
                        class="flex gap-2 items-center bg-gray-800 px-2 py-2 rounded-full">
                        <span class="text-sm text-white font-semibold">{{ org }}</span>
                        <div class="w-4 h-4 group cursor-pointer" @click.stop="orgs.splice(index, 1)">
                            <svg class="w-full h-full" viewBox="0 0 16 16" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.5" y="0.5" width="15" height="15" rx="7.5"
                                    class="stroke-white group-hover:stroke-gray-300" />
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M4.98245 4.16041C4.87468 4.05632 4.73033 3.99872 4.58051 4.00002C4.43068 4.00132 4.28736 4.06142 4.18141 4.16737C4.07546 4.27332 4.01537 4.41664 4.01407 4.56646C4.01276 4.71629 4.07036 4.86063 4.17445 4.96841L7.19902 7.99298L4.17445 11.0175C4.11987 11.0703 4.07634 11.1333 4.04639 11.203C4.01644 11.2727 4.00068 11.3477 4.00002 11.4236C3.99936 11.4995 4.01382 11.5747 4.04255 11.645C4.07128 11.7152 4.11371 11.779 4.16737 11.8326C4.22102 11.8863 4.28482 11.9287 4.35505 11.9574C4.42527 11.9862 4.50052 12.0006 4.57639 12C4.65227 11.9993 4.72725 11.9836 4.79697 11.9536C4.86668 11.9237 4.92974 11.8801 4.98245 11.8255L8.00702 8.80098L11.0316 11.8255C11.1394 11.9296 11.2837 11.9872 11.4335 11.9859C11.5834 11.9846 11.7267 11.9245 11.8326 11.8186C11.9386 11.7126 11.9987 11.5693 12 11.4195C12.0013 11.2697 11.9437 11.1253 11.8396 11.0175L8.81502 7.99298L11.8396 4.96841C11.9437 4.86063 12.0013 4.71629 12 4.56646C11.9987 4.41664 11.9386 4.27332 11.8326 4.16737C11.7267 4.06142 11.5834 4.00132 11.4335 4.00002C11.2837 3.99872 11.1394 4.05632 11.0316 4.16041L8.00702 7.18498L4.98245 4.16041Z"
                                    class="fill-white group-hover:fill-gray-300" />
                            </svg>

                        </div>
                    </div>
                </div>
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
                            @click.stop="removeImage(logo)">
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
const orgs = ref([]);
const org = ref("");

const fbMsg = ref("");
const fbEnabled = ref(false);

const loading = ref(false)
const isLoaded = ref(false);

const router = useRouter();

onBeforeMount(async () => {
    if (route.params.id) {
        if (!strategicStore.statements.length) {
            await strategicStore.fetchStatementAll();
        }

        let statement = strategicStore.statements.find(sta => {
            return sta.id === parseInt(route.params.id);
        })

        title.value = statement.title;
        date.value = statement.date;
        orgs.value = JSON.parse(statement.tags);
        images.value = JSON.parse(statement.images);
        selectedImagePreview.value = JSON.parse(statement.images);
    } else {
        isLoaded.value = true;
    }
})

function addOrg() {

    orgs.value.push(org.value);
    org.value = '';

}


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

async function uploadPolicy() {
    if (!title.value) {
        alert('Title is required!')
        return
    }

    const formData = new FormData()
    formData.append('title', title.value)
    formData.append('date', date.value)

    orgs.value.forEach((org, i) => {
        formData.append(`tags[${i}]`, org);
    })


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

            await strategicStore.updateStatement(route.params.id, formData).then(res => {
                router.push({ name: "StatementList" });
            })

        } else {
            formData.append('FbEnabled', fbEnabled.value ? 1 : 0);
            formData.append('FbMessage', fbMsg.value);

            await strategicStore.cerateStatement(formData).then(res => {
                router.push({ name: "StatementList" });
            })
        }
    } catch (err) {
        console.error(err)
    } finally {
        loading.value = false
    }
}

</script>