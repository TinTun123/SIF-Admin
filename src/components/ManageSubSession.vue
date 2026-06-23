<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Create or Edit Sub sessions</h1>

        <div @click.stop="addSession"
            class="flex justify-center p-2 mt-4 bg-[#1E2939] rounded-t-lg border-gray-400 cursor-pointer hover:bg-[#1E2939]/80 transition text-[#E5E7EB] text-sm font-semibold text-center">
            <h3 class="text-center">+ Add sub session</h3>
        </div>
        <!-- Session dropdown -->
        <div v-for="(session, index) in subSessions" :key="index"
            class="border border-gray-800 bg-transparent cursor-pointer">

            <!-- session header -->
            <div @click="toggleSession(index)" class="flex justify-between items-center text-base p-2">
                <h3>Sub Session {{ index + 1 }}</h3>

                <div class="flex gap-4 items-center">
                    <div @click.stop="saveSubSession(session)"
                        class="text-white px-3 py-2 rounded-full cursor-pointer border border-[#F94B65] text-sm hover:bg-[#F94B65]/40 transition">
                        <div v-if="session.loading" class="flex items-center gap-1">
                            <div class="w-4 h-4 ">
                                <svg class="h-full animate-spin" viewBox="0 0 68 68" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path d="M34 8.5C48.0817 8.5 59.5 19.9183 59.5 34" stroke="#F94B65" stroke-width="4"
                                        stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </div>
                            <span>Saving</span>
                        </div>
                        <span v-else>Save</span>

                    </div>
                    <div @click.stop="deleteSubsession(session.id)"
                        class="text-[#F94B65] px-4 py-2 rounded-full cursor-pointer border border-[#F94B65] text-sm hover:bg-[#F94B65]/20 transition">
                        Delete
                    </div>

                    <!-- Down arrow -->
                    <div class="w-3 h-3">
                        <svg class="w-full h-full" viewBox="0 0 28 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 1.5L14 13.5L26 1.5" stroke="#4D4D4D" stroke-width="2.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </div>

                </div>
            </div>

            <!-- Transition content -->
            <transition name="fade-slide" appear>
                <div v-if="openSessionIndex === index" class="p-4 border-t border-gray-800 space-y-4">
                    <div class="flex flex-col gap-2">
                        <label :for="'session' + index + '_title-eng'"
                            class="text-sm text-gray-200 font-semibold border-l-4 pl-2 border-[#F94B65]">Sub session
                            Title
                            English:</label>
                        <textarea :id="'session' + index + '_title-eng'" v-model="session.title_eng"
                            class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-100 h-[56px]"
                            placeholder="Title of the policy paper (English)" rows="3" />
                    </div>

                    <div class="flex flex-col gap-2">
                        <label :for="'session' + index + '_title-bur'"
                            class="text-sm text-gray-200 font-semibold border-l-4 pl-2 border-[#F94B65]">Sub session
                            Title
                            Burmese:</label>
                        <textarea :id="'session' + index + '_title-bur'" v-model="session.title_bur"
                            class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-100 h-[56px]"
                            placeholder="Title of the policy paper (Burmese)" rows="3" />
                    </div>

                    <div class="flex flex-col gap-2">
                        <label class="text-sm text-gray-200 font-semibold border-l-4 pl-2 border-[#F94B65]">Body Content
                            English:</label>
                        <editor :key="'session' + index + 'content_eng'" v-model="session.content_eng" />
                    </div>

                    <div class="flex flex-col gap-2">
                        <label class="text-sm text-gray-200 font-semibold border-l-4 pl-2 border-[#F94B65]">Body Content
                            Burmese:</label>
                        <editor :key="'session' + index + 'content_bur'" v-model="session.content_bur" />
                    </div>
                </div>
            </transition>
        </div>

        <!-- <div class="pt-6">
            <button @click="handleUpload"
                class="bg-green-600 hover:bg-red-400 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
                :disabled="loading">
                {{ loading ? 'Uploading...' : 'Save' }}
            </button>
        </div> -->


    </div>
</template>

<script setup>
import Editor from '@/components/editor.vue';
import { useStrategicStore } from '@/stores/strategicStore';
import { onBeforeMount, ref, toRaw } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { convertJsonContent } from '@/composible/convertJsonContent';
import { axiosClient } from '../../axios';
import { v4 as uuidv4, validate as uuidValidate } from 'uuid';

const loading = ref(false);

const subSessions = ref([]);
const openSessionIndex = ref(null)
const courseStore = useStrategicStore();
const route = useRoute();
const router = useRouter();

onBeforeMount(async () => {
    if (route.params.id) {
        await courseStore.fetchSubsessionAll(route.params.id).then(res => {
            if (res.status === 200) {
                subSessions.value = res.data.subsessions.map(s => ({
                    ...s,
                    loading: false,
                    content_eng: convertJsonContent(s.content_eng),
                    content_bur: convertJsonContent(s.content_bur)
                }));
            }
        })
    }
})


function addSession() {
    subSessions.value.push({
        id: uuidv4(),
        title_eng: '',
        title_bur: '',
        content_eng: '',
        content_bur: '',
        loading: false,
        number: subSessions.value.length + 1,
    })


    openSessionIndex.value = subSessions.value.length - 1 // auto-open new session
}

function toggleSession(index) {
    openSessionIndex.value = openSessionIndex.value === index ? null : index
}

async function saveSubSession(subSession) {
    subSession.loading = true;
    subSession = toRaw(subSession);

    if (!subSession.title_bur && !subSession.title_eng && !subSession.content_bur && !subSession.content_eng) {
        alert('Please fill all require subSession fields!!');
        return;
    }



    const formData = new FormData();
    formData.append('title_eng', subSession.title_eng);
    formData.append('title_bur', subSession.title_bur);
    formData.append('content_eng', JSON.stringify(subSession.content_eng));
    formData.append('content_bur', JSON.stringify(subSession.content_bur));
    formData.append('number', subSession.number);


    try {
        if (uuidValidate(subSession.id)) {
            // Create new subSession
            await axiosClient.post(`/sessions/${route.params.id}/subsessions`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            }).then(res => {
                if (res.status === 200) {
                    router.push({ name: 'ManageCourse', params: { id: res.data.session.course_id } })
                }
            })
        } else {


            // Edit existing subSession
            formData.append('_method', 'PUT');
            await axiosClient.post(`/sessions/${route.params.id}/subsessions/${subSession.id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            }).then(res => {
                if (res.status === 200) {
                    router.push({ name: 'ManageCourse', params: { id: res.data.session.course_id } })
                }
            })
        }
    } catch (error) {
        subSession.loading = false;
        alert(error.message);
    }
}

async function handleUpload() {
    if (!route.params.id) {
        return
    }
    loading.value = true;

    try {
        const formData = new FormData();
        formData.append('session_id', route.params.id);

        let sessionData = JSON.stringify(
            subSessions.value.map(s => ({
                id: s.id || null,
                title_eng: s.title_eng,
                title_bur: s.title_bur,
                content_eng: s.content_eng,
                content_bur: s.content_bur,
                number: s.number
            }))
        )
        // append sessions as JSON
        if (subSessions.value.length > 0) {
            // Backend expects sessions array
            formData.append("subSessions", sessionData);
        }

        formData.append('_method', 'PUT');
        await axiosClient.post(`/subsessions/${route.params.id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        }).then(res => {
            if (res.status === 200) {

                router.push({ name: 'CourseList' })
            }

        })


    } catch (error) {
        console.error(error);
        alert("Error uploading course.");
    } finally {
        loading.value = false;
    }
}

async function deleteSubsession(subsessionId) {
    const confirmed = window.confirm("Are you sure you want to delete this subSession?");
    if (!confirmed) return;

    try {
        const res = await axiosClient.delete(`subsessions/${subsessionId}`);
        if (res.status === 200) {
            await courseStore.fetchSubsessionAll(route.params.id).then(res => {
                if (res.status === 200) {
                    subSessions.value = res.data.subsessions.map(s => ({
                        ...s,
                        loading: false,
                        content_eng: convertJsonContent(s.content_eng),
                        content_bur: convertJsonContent(s.content_bur)
                    }));
                }
            })
        }
    } catch (err) {
        console.error("Error deleting session:", err);
        alert("Something went wrong while deleting the session.");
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