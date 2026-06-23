<template>
    <div class="mx-12 my-12">
        <div v-if="parseInt(userStore.user.level) > 0">
            <button @click.stop="goToManageAdmin(null)"
                class="bg-[#F94B65] rounded-lg text-white px-4 py-2 cursor-pointer hover:bg-[#F94B65]/70 transition">New
                Admin</button>
        </div>

        <div v-if="userStore.users.length > 0" class="gap-4 my-8 md:grid md:grid-cols-12 md:gap-4 md:mx-6 lg:mx-0">
            <motion.div v-for="(art, index) in userStore.users" @click="goTo(art.id)" :key="index"
                :initial="{ opacity: 0 }" :animate="{ opacity: 1 }" :viewport="{ once: true }"
                :transition="{ duration: 0.6, delay: index * 0.2 }" class="md:col-span-4">

                <div class="p-4 rounded-lg bg-none shadow-lg border border-gray-200 space-y-4">
                    <div class="flex gap-6">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path fill="currentColor"
                                    d="M12 13.077q1.258 0 2.129-.871T15 10.077t-.871-2.129T12 7.077t-2.129.871T9 10.077t.871 2.129t2.129.871M5.616 20q-.691 0-1.153-.462T4 18.384V5.616q0-.691.463-1.153T5.616 4h12.769q.69 0 1.153.463T20 5.616v12.769q0 .69-.462 1.153T18.384 20zm-.193-1h13.154q.212-.133.289-.354t.134-.412q-1.35-1.325-3.137-2.087T12 15.385t-3.863.762T5 18.235q.058.19.134.411t.289.354" />
                            </svg>
                        </div>
                        <div class="">
                            <h3>{{ art.name }}</h3>
                            <h3>{{ art.email }}</h3>
                            <h4 class="text-sm"><span>Role : </span> {{ art.level === 0 ? 'Editor' : 'Admin' }}</h4>
                        </div>
                    </div>
                    <div class="flex justify-end gap-2" v-if="parseInt(userStore.user.level) > 0">
                        <h3 @click.stop="goToManageAdmin(art.id)"
                            class="text-sm font-semibold rounded-lg border border-gray-200 bg-transparent px-3 py-1 cursor-pointer hover:bg-gray-300 transition">
                            Edit</h3>
                        <h3 v-if="art.id !== userStore.user.id" @click.stop="deleteUser(art.id)"
                            class="text-sm text-white font-semibold rounded-lg border border-[#F94B65] bg-[#F94B65] px-3 py-1 cursor-pointer hover:bg-[#F94B65]/70 transition">
                            Delete</h3>
                    </div>
                </div>
            </motion.div>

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

import { useUserStore } from '@/stores/userStore';
import { motion } from 'motion-v';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { axiosClient } from '../../axios';

const router = useRouter();
const userStore = useUserStore();

onMounted(async () => {
    if (!userStore.user) {
        await axiosClient.get('/user').then(res => {
            if (res.status === 200) {
                userStore.user = res.data;
            }
        })
    }

    if (!userStore.users.length) {
        await axiosClient.get('/users').then(res => {
            if (res.status === 200) {
                userStore.users = res.data;
            }
        })
    }
})

function goToManageAdmin(id) {

    router.push({
        name: 'ManageAdmin', params: {
            id: id
        }
    })
}

async function deleteUser(id) {
    await axiosClient.delete(`/user/${id}`).then(res => {
        if (res.status === 200) {
            let userToRemoveIndex = userStore.users.findIndex(usr => usr.id === parseInt(id));
            userStore.users.splice(userToRemoveIndex, 1);
        }
    })
}
</script>