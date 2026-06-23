<template>
    <!-- Full layout container -->
    <div class="flex h-screen bg-gray-950 text-gray-200">
        <!-- Sidebar -->
        <aside class="hidden lg:flex lg:flex-col w-64 bg-gray-900 border-r border-gray-800 py-6 px-4 space-y-2">
            <div class="px-3 mb-6">
                <h2 class="text-xl font-bold tracking-tight text-white">
                    SIF - Admin Panel
                </h2>
            </div>

            <nav class="flex-1 overflow-y-auto pr-2 space-y-1 hide-scrollbar">
                <RouterLink v-for="item in menuItems" :key="item.to" :to="item.to"
                    class="flex items-center px-3 py-2 rounded-lg hover:bg-gray-800 transition"
                    active-class="bg-gray-800 text-white">
                    <span class="text-sm font-medium">{{ item.label }}</span>
                </RouterLink>

                <button @click="logout"
                    class="w-full flex items-center px-3 py-2 rounded-lg hover:bg-red-600/20 text-red-400 hover:text-red-300 transition">
                    <span class="text-sm font-medium">Logout</span>
                </button>
            </nav>
        </aside>

        <!-- Main Content -->
        <main class="flex-1 overflow-y-auto hide-scrollbar">
            <!-- Header -->
            <!-- <header
                class="sticky top-0 z-10 h-16 flex items-center px-6 bg-gray-900 border-b border-gray-800 shadow-sm">
                <h1 class="text-lg font-semibold text-gray-100">Admin Dashboard</h1>
            </header> -->

            <!-- Page Content -->
            <section class="p-6">
                <motion.div :transition="{ duration: 0.6, delay: 0.2 }" :initial="{ opacity: 0, y: 10 }"
                    :animate="{ opacity: 1, y: 0 }">
                    <RouterView />
                </motion.div>
            </section>
        </main>
    </div>
</template>

<script setup>
import { motion } from 'motion-v'
import { axiosClient } from '../../axios'
import { useUserStore } from '@/stores/userStore'
import { useRouter } from 'vue-router'

const router = useRouter()
const userStore = useUserStore();
const menuItems = [
    { label: 'Statements', to: '/adminStatementList' },
    { label: 'Interviews', to: '/adminInterviewsList' },
    { label: 'Podcasts', to: '/adminPodcastsList' },
    { label: 'Articles', to: '/ArticleList' },
    { label: 'Videos', to: '/manageVideo' },
    { label: 'Policies', to: '/adminPolicyList' },
    { label: 'Courses', to: '/adminCourseList' },
    { label: 'Stories', to: '/adminStoryList' },
    { label: 'Movements', to: '/adminMovementList' },
    { label: 'Poems', to: '/adminPoemList' },
    { label: 'Musics', to: '/adminMusicList' },
    { label: 'Comics', to: '/adminComicsList' },
    { label: 'Posters', to: '/adminPosterList' },
    { label: 'Admins', to: '/adminList' }
]

async function logout() {
    try {
        const res = await axiosClient.post('/logout')
        if (res.status === 200) {
            localStorage.removeItem('token')
            userStore.token = null
            console.log("Logout success!");

            router.push({ name: 'Login' })
        }
    } catch (err) {
        console.error('Logout error:', err)
    }
}
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
    display: none;
}

.hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>
