<template>
    <div class="mx-12 my-12">
        <div>
            <button @click.stop="goToManageStatement()"
                class="bg-[#F94B65] rounded-lg text-white px-4 py-2 cursor-pointer hover:bg-[#F94B65]/70 transition">New
                Statement</button>
        </div>

        <div v-if="strategicStore.statements.length > 0" class="gap-4 md:grid md:grid-cols-12 md:gap-4 lg:mx-0 mt-6">
            <div class="col-span-6" v-for="(statement, index) in strategicStore.statements" :key="index">
                <StatementCard :title="statement.title" :date="statement.date"
                    :cover_url="JSON.parse(statement.images)[0]" :orgs="JSON.parse(statement.tags)"
                    @click.stop="goToManageStatement(statement.id)" @delete="deleteStatement(statement.id)">
                </StatementCard>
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

import StatementCard from '@/components/StatementCard.vue';
import { useStrategicStore } from '@/stores/strategicStore';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const strategicStore = useStrategicStore();

onMounted(async () => {
    if (!strategicStore.statements.length) {
        await strategicStore.fetchStatementAll();
    }

})

function goToManageStatement(id) {

    router.push({
        name: 'ManageStatement', params: {
            id: id
        }
    })
}


async function deleteStatement(id) {
    await strategicStore.deleteStatement(id);

}
</script>