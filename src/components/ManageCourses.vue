<template>
    <div class="mx-12 my-12">
        <div class="flex justify-between items-center">
            <h1 class="text-gray-600 text-[24px] mb-12">Create or Edit Course</h1>
            <div @click.stop="deleteCourse(route.params.id)"
                class="text-[#F94B65] px-4 py-1 rounded-full cursor-pointer border border-[#F94B65] text-sm hover:bg-[#F94B65]/20 transition">
                Delete
            </div>
        </div>

        <div class="space-y-4">
            <div class="flex flex-col gap-2">
                <label for="title-eng"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Course
                    Title English :</label>
                <textarea type="text" id="title-eng" v-model="title_eng"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title (English)" required rows="3" />

            </div>

            <div class="flex flex-col gap-2">
                <label for="title_bur"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Course
                    Title Burmese : </label>
                <textarea type="text" id="title_bur" v-model="title_bur"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title (Burmese)" required rows="3"></textarea>

            </div>

            <div class="flex flex-col gap-2">
                <label class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Cover image :
                </label>
                <input type="file" accept="image/*" multiple @change="handleLogoSelect"
                    class="border border-gray-500 rounded-lg p-2 text-sm text-gray-600" />

                <div class="flex justify-start gap-3 mt-2">
                    <div class="w-90 aspect-video rounded overflow-hidden border border-gray-300">
                        <img :src="selectedImagePreview" class="object-cover w-full h-full" />
                    </div>
                </div>
            </div>

            <div class="pt-6">
                <button @click="saveCourse"
                    class="bg-green-600 hover:bg-red-400 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
                    :disabled="loading">
                    {{ loading ? 'Uploading...' : 'Save' }}
                </button>
            </div>
        </div>
        <div v-if="route.params.id" @click.stop="addSession"
            class="flex justify-center p-2 mt-4 bg-gray-300 rounded-t-lg border-gray-400 cursor-pointer hover:bg-gray-400 transition text-gray-800 text-sm font-semibold text-center">
            <h3 class="text-center">+ Add session</h3>
        </div>
        <div v-if="isLoaded">

            <!-- Session dropdown -->
            <div v-for="(session, index) in sessions" :key="index"
                class="border border-gray-300 bg-transparent cursor-pointer">

                <!-- session header -->
                <div @click="toggleSession(index)" class="flex justify-between items-center text-base p-2">
                    <div class="flex items-center gap-2">
                        <div @click.stop="deleteSession(session.id)"
                            class="text-[#F94B65] px-2 py-2 w-8 h-8 rounded-full cursor-pointer text-sm hover:bg-[#F94B65]/20 transition">
                            <svg class="w-full h-full" viewBox="0 0 24 30" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M12.7907 28.3439L12.776 28.3465L12.6813 28.3932L12.6547 28.3985L12.636 28.3932L12.5413 28.3465C12.5271 28.3421 12.5164 28.3443 12.5093 28.3532L12.504 28.3665L12.4813 28.9372L12.488 28.9639L12.5013 28.9812L12.64 29.0799L12.66 29.0852L12.676 29.0799L12.8147 28.9812L12.8307 28.9599L12.836 28.9372L12.8133 28.3679C12.8098 28.3537 12.8022 28.3457 12.7907 28.3439ZM13.144 28.1932L13.1267 28.1959L12.88 28.3199L12.8667 28.3332L12.8627 28.3479L12.8867 28.9212L12.8933 28.9372L12.904 28.9465L13.172 29.0705C13.1889 29.075 13.2018 29.0714 13.2107 29.0599L13.216 29.0412L13.1707 28.2225C13.1662 28.2065 13.1573 28.1968 13.144 28.1932ZM12.1907 28.1959C12.1848 28.1923 12.1778 28.1912 12.171 28.1927C12.1643 28.1941 12.1585 28.1982 12.1547 28.2039L12.1467 28.2225L12.1013 29.0412C12.1022 29.0572 12.1098 29.0679 12.124 29.0732L12.144 29.0705L12.412 28.9465L12.4253 28.9359L12.4307 28.9212L12.4533 28.3479L12.4493 28.3319L12.436 28.3185L12.1907 28.1959Z"
                                    fill="#C83D55" />
                                <path
                                    d="M22.6667 4C23.0203 4 23.3594 4.14048 23.6095 4.39052C23.8595 4.64057 24 4.97971 24 5.33333C24 5.68695 23.8595 6.02609 23.6095 6.27614C23.3594 6.52619 23.0203 6.66667 22.6667 6.66667H21.3333L21.3293 6.76133L20.0853 24.1893C20.0374 24.8621 19.7364 25.4917 19.2428 25.9514C18.7492 26.4111 18.0998 26.6667 17.4253 26.6667H6.57333C5.89885 26.6667 5.24942 26.4111 4.75585 25.9514C4.26227 25.4917 3.96122 24.8621 3.91333 24.1893L2.66933 6.76267L2.66667 6.66667H1.33333C0.979711 6.66667 0.640573 6.52619 0.390524 6.27614C0.140476 6.02609 0 5.68695 0 5.33333C0 4.97971 0.140476 4.64057 0.390524 4.39052C0.640573 4.14048 0.979711 4 1.33333 4H22.6667ZM14.6667 0C15.0203 0 15.3594 0.140476 15.6095 0.390524C15.8595 0.640573 16 0.979711 16 1.33333C16 1.68696 15.8595 2.02609 15.6095 2.27614C15.3594 2.52619 15.0203 2.66667 14.6667 2.66667H9.33333C8.97971 2.66667 8.64057 2.52619 8.39052 2.27614C8.14048 2.02609 8 1.68696 8 1.33333C8 0.979711 8.14048 0.640573 8.39052 0.390524C8.64057 0.140476 8.97971 0 9.33333 0H14.6667Z"
                                    fill="#F94B65" />
                            </svg>
                        </div>
                        <h3>Session {{ index + 1 }}</h3>
                    </div>

                    <div class="flex gap-4">
                        <div class="flex items-center gap-4">
                            <div @click.stop="saveSession(session)"
                                class="text-white px-3 py-2 rounded-full cursor-pointer border border-[#F94B65] text-sm hover:bg-[#F94B65]/40 transition">
                                <div v-if="session.loading" class="flex items-center gap-1">
                                    <div class="w-4 h-4 ">
                                        <svg class="h-full animate-spin" viewBox="0 0 68 68" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path d="M34 8.5C48.0817 8.5 59.5 19.9183 59.5 34" stroke="#F94B65"
                                                stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </div>
                                    <span>Saving</span>
                                </div>
                                <span v-else>Save</span>

                            </div>
                            <div @click.stop="goToSubSession(session.id)"
                                class="text-white px-4 py-2 rounded-full cursor-pointer bg-[#F94B65] text-sm hover:bg-[#F94B65]/80 transition">
                                Sub sessions
                            </div>
                            <!-- Down arrow -->
                            <div class="w-3 h-3">
                                <svg class="w-full h-full" viewBox="0 0 28 15" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 1.5L14 13.5L26 1.5" stroke="#4D4D4D" stroke-width="2.5"
                                        stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    

                </div>
                <!-- Transition content -->
                <transition name="fade-slide" appear>

                    <div v-if="openSessionIndex === index" class="p-4 border-t border-gray-200 space-y-4">
                        <div class="flex flex-col gap-2">
                            <label :for="'session' + index + '_title-eng'"
                                class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">Session
                                Title
                                English:</label>
                            <textarea :id="'session' + index + '_title-eng'" v-model="session.title_eng"
                                class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-100 h-[56px]"
                                placeholder="Title (English)" rows="3" />
                        </div>

                        <div class="flex flex-col gap-2">
                            <label :for="'session' + index + '_title-bur'"
                                class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">Session
                                Title
                                Burmese:</label>
                            <textarea :id="'session' + index + '_title-bur'" v-model="session.title_bur"
                                class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-100 h-[56px]"
                                placeholder="Title (Burmese)" rows="3" />
                        </div>

                        <div class="flex flex-col gap-2 z-999">
                            <label class="text-sm text-gray-300 font-semibold border-l-4 pl-2 border-[#F94B65]">Body
                                Content
                                English:</label>
                            <editor :key="'session' + index + 'content_eng'" v-model="session.content_eng" />
                        </div>

                        <div class="flex flex-col gap-2 ">
                            <label class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Body
                                Content
                                Burmese:</label>
                            <editor :key="'session' + index + 'content_bur'" v-model="session.content_bur" />
                        </div>
                    </div>
                </transition>
            </div>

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
import { onBeforeMount, onMounted, ref, toRaw, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { convertJsonContent } from '@/composible/convertJsonContent';
import { axiosClient } from '../../axios';
import { v4 as uuidv4, validate as uuidValidate } from 'uuid';


const loading = ref(false);
const selectedImagePreview = ref(null);
const selectedImage = ref(null);
const title_eng = ref("");
const title_bur = ref("");
const sessions = ref([]);
const openSessionIndex = ref(null)
const courseStore = useStrategicStore();
const route = useRoute();
const router = useRouter();
const isLoaded = ref(false);

onBeforeMount(async () => {
    if (route.params.id) {
        if (!courseStore.courses.length) {
            await courseStore.fetchCourses();
        }

        const course = courseStore.courses.find((course) => {
            return course.id === parseInt(route.params.id);
        });

        if (course) {
            title_eng.value = course.title_eng;
            title_bur.value = course.title_bur;
            selectedImagePreview.value = course.cover_url;
            await courseStore.fetchSessionAll(route.params.id).then(res => {
                if (res.status === 200) {
                    sessions.value = res.data.sessions.map(s => ({
                        ...s,
                        loading: false,
                        content_eng: convertJsonContent(s.content_eng),
                        content_bur: convertJsonContent(s.content_bur)
                    }));
                }
            })

            isLoaded.value = true;

        }

    } else {
        isLoaded.value = true;
    }
})

function goToSubSession(Sessionid) {
    router.push({
        name: 'ManageSubSessions', params: {
            id: Sessionid
        }
    })
}
function handleLogoSelect(event) {
    const file = event.target.files[0]
    if (!file) return

    if (selectedImagePreview.value) {
        URL.revokeObjectURL(selectedImagePreview.value)
    }

    selectedImage.value = file
    selectedImagePreview.value = URL.createObjectURL(file)
}

function addSession() {
    sessions.value.push({
        id: uuidv4(),
        title_eng: '',
        title_bur: '',
        content_eng: '',
        content_bur: '',
        loading: false,
        number: sessions.value.length + 1,
    })

    openSessionIndex.value = sessions.value.length - 1 // auto-open new session
}

function isUUID(id) {
    return uuidValidate(id);
}

function toggleSession(index) {
    openSessionIndex.value = openSessionIndex.value === index ? null : index
}

async function saveCourse() {
    if (!title_eng.value || !title_bur.value) {
        alert("Please fill in both English and Burmese titles.");
        return;
    }

    loading.value = true;

    try {
        const formData = new FormData();

        formData.append("title_eng", title_eng.value);
        formData.append("title_bur", title_bur.value);

        // append image if exists
        if (selectedImage.value) {
            formData.append("cover_url", selectedImage.value);
        }
        formData.append('type', 'Learning');

        if (route.params.id) {
            formData.append('_method', 'PUT');

            await axiosClient.post(`/courses/${route.params.id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            }).then(res => {
                if (res.status === 200) {
                    let index = courseStore.courses.findIndex(course => {
                        return course.id === parseInt(route.params.id);
                    })
                    courseStore.courses[index] = res.data.course;
                    router.push({ name: 'CourseList' })
                }

            })

        } else {
            await axiosClient.post('/courses', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            }).then(res => {
                if (res.status === 200) {
                    courseStore.courses.push(res.data.course)
                    router.push({ name: 'CourseList' })
                }

            })
        }
    } catch (error) {
        loading.value = false;
        alert(error.message);
    }
}

async function saveSession(session) {
    session.loading = true;
    session = toRaw(session);

    if (!session.title_bur && !session.title_eng && !session.content_bur && !session.content_eng) {
        alert('Please fill all require session fields!!');
        return;
    }



    const formData = new FormData();
    formData.append('title_eng', session.title_eng);
    formData.append('title_bur', session.title_bur);
    formData.append('content_eng', JSON.stringify(session.content_eng));
    formData.append('content_bur', JSON.stringify(session.content_bur));
    formData.append('number', session.number);

    try {
        if (uuidValidate(session.id)) {
            // Create new session
            await axiosClient.post(`/courses/${route.params.id}/sessions`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            }).then(res => {
                if (res.status === 200) {
                    router.push({ name: 'CourseList' })
                }
            })
        } else {
            console.log(typeof session.id);

            // Edit existing session
            formData.append('_method', 'PUT');
            await axiosClient.post(`/courses/${route.params.id}/sessions/${session.id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            }).then(res => {
                if (res.status === 200) {
                    router.push({ name: 'CourseList' })
                }
            })
        }
    } catch (error) {
        session.loading = false;
        alert(error.message);
    }
}


async function handleUpload() {
    if (!title_eng.value || !title_bur.value) {
        alert("Please fill in both English and Burmese titles.");
        return;
    }

    loading.value = true;

    try {
        const formData = new FormData();

        // append base course info
        formData.append("title_eng", title_eng.value);
        formData.append("title_bur", title_bur.value);

        // append image if exists
        if (selectedImage.value) {
            formData.append("cover_url", selectedImage.value);
        }
        formData.append('type', 'Learning');

        let sessionData = JSON.stringify(
            sessions.value.map(s => ({
                id: s.id || null,
                title_eng: s.title_eng,
                title_bur: s.title_bur,
                content_eng: s.content_eng,
                content_bur: s.content_bur,
                number: s.number
            }))
        )
        // append sessions as JSON
        if (sessions.value.length > 0) {
            // Backend expects sessions array
            formData.append("sessions", sessionData);
        }

        if (route.params.id) {
            formData.append('_method', 'PUT');
            await axiosClient.post(`/courses/${route.params.id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            }).then(res => {
                if (res.status === 200) {
                    let index = courseStore.courses.findIndex(course => {
                        return course.id === parseInt(route.params.id);
                    })
                    courseStore.courses[index] = res.data.course;
                    router.push({ name: 'CourseList' })
                }

            })
        } else {
            await axiosClient.post('/courses', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            }).then(res => {
                if (res.status === 200) {
                    courseStore.courses.push(res.data.course)
                    router.push({ name: 'CourseList' })
                }

            })
        }

        title_eng.value = "";
        title_bur.value = "";
        sessions.value = [
            { title_eng: '', title_bur: '', content_eng: '', content_bur: '' },
        ];
        selectedImage.value = null;
        selectedImagePreview.value = null;
    } catch (error) {
        console.error(error);
        alert("Error uploading course.");
    } finally {
        loading.value = false;
    }
}


async function deleteSession(sessionId) {

    const confirmed = window.confirm("Are you sure you want to delete this session?");
    if (!confirmed) return;

    let session_remove_index = sessions.value.findIndex(sess => sess.id === sessionId);
    if (isUUID(sessionId)) {
        sessions.value.splice(session_remove_index, 1);
        return;
    }

    try {
        const res = await axiosClient.delete(`sessions/${sessionId}`);
        if (res.status === 200) {
            const sessionRes = await courseStore.fetchSessionAll(route.params.id);
            if (sessionRes.status === 200) {
                sessions.value = sessionRes.data.sessions.map((s) => ({
                    ...s,
                    content_eng: convertJsonContent(s.content_eng),
                    content_bur: convertJsonContent(s.content_bur),
                }));
            }
        }
    } catch (err) {
        console.error("Error deleting session:", err);
        alert("Something went wrong while deleting the session.");
    }

}


async function deleteCourse(courseId) {
    if (route.params.id) {

        const confirmed = window.confirm("Are you sure you want to delete this Course?");
        if (!confirmed) return;

        try {
            const res = await axiosClient.delete(`courses/${courseId}`);
            if (res.status === 200) {
                router.push({ name: 'CourseList' });
            }
        } catch (err) {
            console.error("Error deleting Course:", err);
            alert("Something went wrong while deleting the Course.");
        }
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