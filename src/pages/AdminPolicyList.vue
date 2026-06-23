<template>
    <div class="my-12">
        <div>

            <button @click.stop="goTo"
                class="bg-[#F94B65] rounded-lg text-white px-4 py-2 cursor-pointer hover:bg-[#F94B65]/70 transition">Create
                new</button>
        </div>
        <div v-if="policiesStore.policies.length > 0"
            class="gap-4 my-8 md:grid md:grid-cols-12 md:gap-4 md:mx-6 lg:mx-0">

            <policiesCard @click.stop="editPolicy(item.id)" class="col-span-6 h-full"
                v-for="(item, index) in policiesStore.policies" :key="index" :title_eng="item.title_eng"
                :title_bur="item.title_bur" :orgs="item.organizations" :logos="item.logos" :date="item.date"
                :isAdmin="true" @delete="deletePolicy(item.id)">
            </policiesCard>

        </div>
        <div v-else class="h-[120px] mt-[96px] flex flex-col items-center justify-center lg:col-span-12 lg:text-center">
            <svg class="h-full animate-spin" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M34 8.5C48.0817 8.5 59.5 19.9183 59.5 34" stroke="#F94B65" stroke-width="4"
                    stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <h3 class="text-white text-base md:text-[20px]">Loading ...</h3>
        </div>
    </div>
</template>

<script setup>

import PoliciesCard from '@/components/policiesCard.vue'
import { usePoliciesStore } from '@/stores/policiesStore'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { axiosClient } from '../../axios'

const policiesStore = usePoliciesStore()
const router = useRouter();

onMounted(async () => {
    await policiesStore.fetchPolicies()
})

function goTo() {
    router.push({ name: 'ManagePolicies' })
}
async function deletePolicy(id) {
    try {
        await axiosClient.delete(`/policies/${id}`).then(res => {
            if (res.status === 200) {
                policiesStore.policies = policiesStore.policies.filter(pol => {
                    return pol.id !== parseInt(id);
                })
            }
        });
        // Refresh list or remove from UI
    } catch (err) {
        console.error(err);
        alert('Failed to delete video.');
    }
}

function editPolicy(id) {
    router.push({
        name: 'ManagePolicies', params: {
            id: id
        }
    });
}
</script>