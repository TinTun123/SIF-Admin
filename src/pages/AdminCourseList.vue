<template>
    <div class="mx-12 my-12">
        <div>
            <button @click.stop="goToManageCourse"
                class="bg-[#F94B65] rounded-lg text-white px-4 py-2 cursor-pointer hover:bg-[#F94B65]/70 transition">New
                course</button>
        </div>

        <div v-if="courseStore.courses.length > 0" class="gap-4 my-8 md:grid md:grid-cols-12 md:gap-4 md:mx-6 lg:mx-0">
            <LearningCard @delete="deleteCourse" @click.stop="goTo(course.id)"
                v-for="(course, index) in courseStore.courses" :key="index" :title="course.title_eng"
                :cover_url="course.cover_url" :total_session="course.sessions_count" :id="course.id">
            </LearningCard>


        </div>
        <div v-else class="h-[120px] mt-[96px] flex flex-col items-center justify-center lg:col-span-12 lg:text-center">
            <svg class="h-full animate-spin" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M34 8.5C48.0817 8.5 59.5 19.9183 59.5 34" stroke="#F94B65" stroke-width="4"
                    stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <h3 class="text-gray-600 text-base md:text-[20px]">Loading ...</h3>
        </div>
    </div>
</template>

<script setup>

import LearningCard from '@/components/LearningCard.vue';
import { useStrategicStore } from '@/stores/strategicStore';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { axiosClient } from '../../axios';

const router = useRouter();
const courseStore = useStrategicStore();

onMounted(async () => {
    if (!courseStore.courses.length) {
        await courseStore.fetchCourses();
    }
})
function goToManageCourse() {
    router.push({ name: 'ManageCourse' })
}

function goTo(id) {
    router.push({
        name: "ManageCourse", params: {
            id: id
        }
    })
}

async function deleteCourse(id) {
    await axiosClient.delete(`/courses/${id}`).then(res => {
        if (res.status === 200) {
            const index = courseStore.courses.findIndex(course => {
                return course.id === id;
            });

            courseStore.courses.splice(index, 1);
        }
    })
}
</script>