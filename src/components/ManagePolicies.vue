<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-300 text-[24px] mb-12">Manage Policies</h1>
        <div class="space-y-4">
            <div class="flex flex-col gap-2">
                <label for="title-eng"
                    class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">Policy
                    Title English :</label>
                <textarea type="text" id="title-eng" v-model="title_eng"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-200 h-[56px]"
                    placeholder="Title of the policy paper (English)" required rows="3" />

            </div>

            <div class="flex flex-col gap-2">
                <label for="title_bur"
                    class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">Policy
                    Title Burmese : </label>
                <textarea type="text" id="title_bur" v-model="title_bur"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-200 h-[56px]"
                    placeholder="Title of the policy paper (Burmese)" required rows="3"></textarea>

            </div>
            <div class="flex flex-col gap-2">
                <label class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Thumbnail image :
                </label>
                <input type="file" accept="image/*" multiple @change="handleFileSelect"
                    class="border border-gray-500 rounded-lg p-2 text-sm text-gray-300" />

                <div class="flex justify-start gap-3 mt-2">
                    <div class="w-90 aspect-video rounded overflow-hidden border border-gray-300">
                        <img :src="coverImagePrevise" class="object-fit w-full h-full" />
                    </div>
                </div>
            </div>
            <div class="grid grid-cols-12 gap-12">
                <div class="flex flex-col gap-2 col-span-3">
                    <label for="date"
                        class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">Issuse Date :
                    </label>
                    <input type="date" id="date" v-model="date"
                        class="border border-gray-600 rounded-lg px-3 py-2 text-gray-300 focus:outline-none focus:border-gray-500" />

                </div>

                <div class="flex flex-col gap-2 items-start col-span-9">
                    <label for="organization"
                        class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">Organizations :
                    </label>
                    <div class="flex gap-2">
                        <input type="text" v-model="orgInput" placeholder="Organizations" id="organization"
                            class="border border-gray-600 rounded-lg px-3 py-2 text-gray-300 focus:outline-none focus:border-gray-500">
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
            </div>
            <div class="flex flex-col gap-2">
                <label class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Organization Logos:
                </label>
                <input type="file" accept="image/*" multiple @change="handleFileSelect"
                    class="border border-gray-500 rounded-lg p-2 text-sm text-gray-300" />

                <div class="flex flex-wrap gap-3 mt-2">
                    <div v-for="(logo, index) in selectedLogosPreview" :key="index"
                        class="relative w-20 h-20 rounded overflow-hidden border border-gray-300">
                        <img :src="logo" class="object-cover w-full h-full" />
                        <button type="button"
                            class="absolute top-1 right-1 bg-black/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                            @click.stop="removeLogo(logo)">
                            ×
                        </button>
                    </div>
                </div>
            </div>

            <div class="flex flex-col gap-2">
                <label for="content-eng"
                    class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">Body
                    Content English:
                </label>
                <editor key="policy_content_eng" v-model="content_eng" />
            </div>

            <div class="flex flex-col gap-2">
                <label for="content-eng"
                    class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">Body
                    Content Burmese:
                </label>
                <editor key="policy_content_bur" v-model="content_bur" />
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
import { usePoliciesStore } from '@/stores/policiesStore';
import { onBeforeMount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { convertJsonContent } from '@/composible/convertJsonContent';
import { axiosClient } from '../../axios';

const route = useRoute();
const policiesStore = usePoliciesStore();
// form fields
const title_eng = ref('')
const title_bur = ref('')
const date = ref('')
const orgs = ref([])
const orgInput = ref('')
const content_eng = ref("")
const content_bur = ref("")
const logos = ref([]) // will store File objects
const selectedLogosPreview = ref([])
const loading = ref(false)
const router = useRouter();
const coverImage = ref(null);
const coverImagePrevise = ref(null);

onBeforeMount(() => {
    if (!coverImagePrevise.value) {
        coverImagePrevise.value = '/images/upload - image.svg';
    }

    if (route.params.id) {
        const policy = policiesStore.policies.find((pol) => {
            return pol.id === parseInt(route.params.id);
        });

        if (policy) {
            title_eng.value = policy.title_eng;
            title_bur.value = policy.title_bur;
            date.value = policy.date;
            orgs.value = policy.organizations;
            content_eng.value = convertJsonContent(policy.content_eng);
            content_bur.value = convertJsonContent(policy.content_bur);

            selectedLogosPreview.value = policy.logos;
            logos.value = policy.logos;
            coverImagePrevise.value = policy.thumbnail;
        }

    }
})

function addOrg() {
    if (orgInput.value) {
        orgs.value.push(orgInput.value);
        orgInput.value = "";
    }
}

function handleLogoSelect(event) {
    const files = Array.from(event.target.files)
    logos.value.push(...files)
    selectedLogosPreview.value.push(...files.map(file => URL.createObjectURL(file)))
}

function removeLogo(logo) {
    logos.value = logos.value.filter(log => {
        return log !== logo;
    })
    selectedLogosPreview.value = selectedLogosPreview.value.filter(log => {
        return log !== logo;
    })
}

function handleFileSelect(event) {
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
        alert('English title is required!')
        return
    }

    const formData = new FormData()
    formData.append('title_eng', title_eng.value)
    formData.append('title_bur', title_bur.value)
    formData.append('date', date.value || '')
    formData.append('organizations', orgs.value.join('#'))
    formData.append('content_eng', JSON.stringify(content_eng.value))
    formData.append('content_bur', JSON.stringify(content_bur.value))

    if (coverImage.value) {
        formData.append('thumbnail', coverImage.value);
    }

    if (route.params.id) {
        // Separate URLs and new files
        const existingUrls = logos.value.filter(l => typeof l === 'string')
        const newFiles = logos.value.filter(l => l instanceof File)

        // Add existing URLs
        existingUrls.forEach((url, i) => {
            formData.append(`existing_logos[${i}]`, url)
        })

        // Add new files
        newFiles.forEach((file, i) => {
            formData.append(`logos[${i}]`, file)
        })

        formData.append('_method', 'PUT');

    } else {

        logos.value.forEach((file, index) => {
            formData.append(`logos[${index}]`, file)
        })

    }


    try {

        loading.value = true

        if (route.params.id) {
            await axiosClient.post(`/policies/${route.params.id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            }).then(res => {
                let updatedIndex = policiesStore.policies.findIndex(pol => {
                    return pol.id === res.data.policy;
                })
                policiesStore.policies[updatedIndex] = res.data.policy;
                router.push({ name: "AdminPolicyList" });
            })
        } else {
            await axiosClient.post('/policies', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            }).then(res => {
                if (res.status === 200) {
                    policiesStore.policies.push(res.data.policy)
                    router.push({ name: "AdminPolicyList" });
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