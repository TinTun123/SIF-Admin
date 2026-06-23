<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Manage Admin</h1>
        <form class="space-y-4" id="registerForm">
            <div class="flex flex-col gap-2">
                <label for="Username"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Username :</label>
                <input type="text" id="Username" v-model="user.username"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600"
                    placeholder="Enter username" required />

            </div>
            <div class="grid grid-cols-12 gap-4">
                <div class="flex flex-col gap-2 col-span-6">
                    <label for="Email"
                        class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Email
                        :</label>
                    <input :disabled="route.params.id" type="mail" id="Email" v-model="user.email"
                        class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600"
                        placeholder="Enter email" required />

                </div>
                <div class="flex flex-col gap-2 col-span-6">
                    <label for="level" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                        User level:
                    </label>

                    <select id="level" v-model="user.level"
                        class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600" required>
                        <option disabled value="">Select a role</option>
                        <option value="0">Editor</option>
                        <option value="1">Admin</option>
                    </select>
                </div>
            </div>

            <div class="flex flex-col gap-2">
                <label for="pwd" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Password
                    :</label>
                <input type="password" id="pwd" autocomplete v-model="user.password"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600"
                    placeholder="Password" required />

            </div>
            <div class="flex flex-col gap-2">
                <label for="confirm_password"
                    class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Confirmation password
                    :</label>
                <input type="password" id="confirm_password" autocomplete v-model="user.password_confirmation"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600"
                    placeholder="Enter password again" required />

            </div>

            <div class="pt-6">
                <button @click.prevent="uploadAdmin"
                    class="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
                    :disabled="loading">
                    {{ loading ? 'Saving...' : 'Save' }}
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { axiosClient } from '../../axios';
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/userStore';

const loading = ref(false);
const userStore = useUserStore();
const router = useRouter();
const route = useRoute();

const user = ref({
    username: "",
    password: "",
    email: "",
    level: 0,
    password_confirmation: ""
})

onMounted(() => {
    if (route.params.id) {
        let currentUsr = userStore.users.find(usr => {
            return usr.id === parseInt(route.params.id);
        })

        user.value.username = currentUsr.name;
        user.value.email = currentUsr.email;
        user.value.level = currentUsr.level;
    }
})

async function uploadAdmin() {

    if (user.value.username && user.value.email) {

        loading.value = true;
        const formData = new FormData();
        formData.append('username', user.value.username);
        formData.append('password', user.value.password);
        formData.append('email', user.value.email);
        formData.append('level', user.value.level);
        formData.append('password_confirmation', user.value.password_confirmation);

        if (route.params.id) {

            formData.append('_method', 'PUT');
            await axiosClient.post(`/user/${route.params.id}`, formData).then(res => {
                if (res.status === 200) {
                    loading.value = false;
                    let index = userStore.users.findIndex(usr => {
                        return usr.id === parseInt(route.params.id);
                    })

                    userStore.users[index] = res.data.user;
                    router.push({ name: 'AdminList' });
                }
            }).catch(error => {
                alert(error.message);
                loading.value = false;
            })

        } else {

            await axiosClient.post('/register', formData).then(res => {
                if (res.status === 200) {
                    loading.value = false;
                    userStore.users.push(res.data.user);
                    router.push({ name: 'AdminList' });
                }
            }).catch(error => {
                loading.value = false;
            })
        }
    }
}
</script>