<template>
    <div class="mx-12 my-12">
        <div>
            <button @click.stop="goToManagePoem()"
                class="bg-[#F94B65] rounded-lg text-white px-4 py-2 cursor-pointer hover:bg-[#F94B65]/70 transition">New
                Poems</button>
        </div>

        <div v-if="strategicStore.poems.length > 0" class="gap-4 my-8 md:grid md:grid-cols-12 md:gap-4 md:mx-6 lg:mx-0">
            <motion.div v-for="(poem, index) in strategicStore.poems" @click="goToManagePoem(poem.id)" :key="index"
                :initial="{ opacity: 0 }" :animate="{ opacity: 1 }" :viewport="{ once: true }"
                :transition="{ duration: 0.6, delay: index * 0.2 }" class="md:col-span-6">
                <PoemCard :title="poem.title" :poet="poem.author" :cover_url="poem.cover_url"
                    @delete="deletePoem(poem.id)">

                </PoemCard>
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
import PoemCard from '@/components/PoemCard.vue';
import { useStrategicStore } from '@/stores/strategicStore';
import { motion } from 'motion-v';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const strategicStore = useStrategicStore();

onMounted(async () => {
    if (!strategicStore.poems.length) {
        await strategicStore.fetchPoemAll().then(res => {

        })
    }

})

function goToManagePoem(id) {

    router.push({
        name: 'ManagePoems', params: {
            id: id
        }
    })
}


async function deletePoem(id) {
    await strategicStore.deletePoem(id).then(res => {

    })
}
</script>