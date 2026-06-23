<template>
    <div class="group h-full flex flex-col justify-between md:col-span-6"
        :class="[route.name !== 'Statements' ? 'p-4 border border-gray-200 rounded-lg cursor-pointer' : 'border-b-2 border-[#F94B65] border-dashed pb-4']">
        <div>
            <!-- Title & date -->
            <div class="flex flex-col gap-2 px-3 py-2 border-l-3 border-[#F94B65] mb-4">
                <h1 class="text-sm md:text-base lg:text-[16px] text-justify leading-[32px] text-white">{{ title }}
                </h1>

            </div>

            <!-- Cover image -->
            <div class="my-4 flex justify-center">
                <div class="aspect-[0.71] w-50">
                    <img :src="cover_url" @load="checkAspect" ref="imageEl" class="h-full w-full rounded-lg"
                        alt=""></img>
                </div>
            </div>

            <!-- Author & tags -->
            <div class="flex flex-col gap-2 justify-between mb-4">
                <h3 v-for="(org, index) in orgs" :key="index"
                    class="text-[12px] font-semibold tracking-wider border-r-2 border-white text-white pr-2 text-right">
                    {{ org }}
                </h3>
            </div>
        </div>

        <div class="flex justify-between gap-4 mt-auto cursor-pointer">
            <div>
                <span class="text-[12px] font-semibold text-white">{{ date }}</span>
            </div>
            <div @click.stop="emits('delete')"
                class="active:bg-[#F94B65] bg-[#F94B65] hover:bg-[#F94B65]/70 transition cursor-pointer px-4 py-1 text-[12px] text-white rounded-full border border-gray-300">

                <span>Delete</span>
            </div>
        </div>
    </div>

</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const emits = defineEmits(['delete'])
const aspect = ref(null);
const imageEl = ref(null);
const route = useRoute();

const props = defineProps({
    title: String,
    cover_url: String,
    date: String,
    orgs: Array,
    id: Number
})
function checkAspect() {
    const img = imageEl.value;
    if (!img) return;

    const width = img.naturalWidth;
    const height = img.naturalHeight;

    if (width > height) {
        aspect.value = 'landscape';
    } else if (height > width) {
        aspect.value = 'portrait';
    } else {
        aspect.value = 'square';
    }
}
</script>