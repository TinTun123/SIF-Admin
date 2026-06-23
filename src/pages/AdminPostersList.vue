<template>
    <div class="mx-12 my-12">
        <div>
            <button @click.stop="goToManagePoster()"
                class="bg-[#F94B65] rounded-lg text-white px-4 py-2 cursor-pointer hover:bg-[#F94B65]/70 transition">New
                Poster</button>
        </div>

        <div v-if="strategicStore.posters.length" class="gap-4 md:grid md:grid-cols-12 md:gap-4 lg:mx-0 mt-6">
            <div v-for="(poster, index) in strategicStore.posters" :key="index"
                class="col-span-3 flex flex-col justify-between aspect-[0.71] gap-4 p-4 relative rounded-lg shadow-lg hover:shadow-sm cursor-pointer transition border border-gray-200">
                <h3 class="text-sm font-semibold z-100">{{ poster.date }}</h3>

                <div class="flex justify-end gap-2 z-100">
                    <h3 @click.stop="goToManagePoster(poster.id)"
                        class="text-sm font-semibold rounded-lg border border-gray-400 bg-gray-700 px-3 py-1 cursor-pointer hover:bg-gray-600 transition">
                        Edit</h3>
                    <h3 @click.stop="deletePoster(poster.id)"
                        class="text-sm text-white font-semibold rounded-lg border border-[#F94B65] bg-[#F94B65] px-3 py-1 cursor-pointer hover:bg-[#F94B65]/70 transition">
                        Delete</h3>
                </div>

                <div class="absolute top-0 bottom-0 left-0 right-0 z-0 rounded-lg overflow-hidden brightness-90">
                    <img :src="JSON.parse(poster.images)[0]" class="w-full h-full" alt="">
                </div>
            </div>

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
import { useStrategicStore } from '@/stores/strategicStore';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const strategicStore = useStrategicStore();

onMounted(async () => {
    if (!strategicStore.posters.length) {
        await strategicStore.fetchPosterAll();
    }

})

function goToManagePoster(id) {

    router.push({
        name: 'ManagePoster', params: {
            id: id
        }
    })
}


async function deletePoster(id) {
    await strategicStore.deletePoster(id);
}
</script>