<template>

    <div class="pb-6 border-b-2 border-dashed border-[#F94B65] md:col-span-6 space-y-4">
        <div class="relative overflow-hidden rounded-lg">
            <div
                class="text-white text-[12px] px-2 py-0 bg-black/60 font-semibold absolute top-0 left-0 rounded-br-lg z-999">
                <span>{{ date }}</span>
            </div>
            <video :src="vidURL + '#t=2'" class="aspect-video rounded-lg" controls></video>

            <!-- save button -->
            <div class="flex items-center gap-2 absolute top-0 right-0 px-2 py-1 rounded-bl-lg bg-[#F94B65]">
                <div class="w-3 h-3">
                    <svg class="w-full h-full" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd"
                            d="M8.88877 7.24444V0.888889C8.88877 0.653141 8.79512 0.427048 8.62843 0.260349C8.46173 0.0936505 8.23563 0 7.99989 0C7.76414 0 7.53805 0.0936505 7.37135 0.260349C7.20465 0.427048 7.111 0.653141 7.111 0.888889V7.24444L5.13766 4.77689C5.06615 4.68169 4.97624 4.60183 4.87326 4.54205C4.77029 4.48227 4.65636 4.44379 4.53823 4.42889C4.4201 4.41398 4.30018 4.42297 4.18559 4.4553C4.07099 4.48763 3.96407 4.54266 3.87115 4.61711C3.77823 4.69157 3.70122 4.78393 3.64468 4.88872C3.58815 4.9935 3.55324 5.10858 3.54203 5.22712C3.53083 5.34566 3.54355 5.46524 3.57944 5.57877C3.61534 5.69229 3.67368 5.79745 3.751 5.888L7.30655 10.3324C7.38984 10.4363 7.49538 10.52 7.61539 10.5776C7.73539 10.6352 7.86679 10.6651 7.99989 10.6651C8.13298 10.6651 8.26438 10.6352 8.38439 10.5776C8.50439 10.52 8.60993 10.4363 8.69322 10.3324L12.2488 5.888C12.3261 5.79745 12.3844 5.69229 12.4203 5.57877C12.4562 5.46524 12.4689 5.34566 12.4577 5.22712C12.4465 5.10858 12.4116 4.9935 12.3551 4.88872C12.2986 4.78393 12.2215 4.69157 12.1286 4.61711C12.0357 4.54266 11.9288 4.48763 11.8142 4.4553C11.6996 4.42297 11.5797 4.41398 11.4615 4.42889C11.3434 4.44379 11.2295 4.48227 11.1265 4.54205C11.0235 4.60183 10.9336 4.68169 10.8621 4.77689L8.88877 7.24444Z"
                            fill="white" />
                        <path fill-rule="evenodd" clip-rule="evenodd"
                            d="M5.91733 11.4436L3.87378 8.88892H1.77778C1.30628 8.88892 0.854097 9.07622 0.520699 9.40962C0.187301 9.74301 0 10.1952 0 10.6667V14.2222C0 14.6937 0.187301 15.1459 0.520699 15.4793C0.854097 15.8127 1.30628 16 1.77778 16H14.2222C14.6937 16 15.1459 15.8127 15.4793 15.4793C15.8127 15.1459 16 14.6937 16 14.2222V10.6667C16 10.1952 15.8127 9.74301 15.4793 9.40962C15.1459 9.07622 14.6937 8.88892 14.2222 8.88892H12.1262L10.0818 11.4436C9.83195 11.7558 9.51509 12.0079 9.15466 12.1811C8.79423 12.3543 8.39945 12.4443 7.99956 12.4443C7.59966 12.4443 7.20489 12.3543 6.84445 12.1811C6.48402 12.0079 6.16716 11.7558 5.91733 11.4436ZM12.4444 11.5556C12.2087 11.5556 11.9826 11.6492 11.8159 11.8159C11.6492 11.9826 11.5556 12.2087 11.5556 12.4445C11.5556 12.6802 11.6492 12.9063 11.8159 13.073C11.9826 13.2397 12.2087 13.3334 12.4444 13.3334H12.4533C12.6891 13.3334 12.9152 13.2397 13.0819 13.073C13.2486 12.9063 13.3422 12.6802 13.3422 12.4445C13.3422 12.2087 13.2486 11.9826 13.0819 11.8159C12.9152 11.6492 12.6891 11.5556 12.4533 11.5556H12.4444Z"
                            fill="white" />
                    </svg>

                </div>
                <span class="text-white text-sm">Save</span>
            </div>
        </div>

        <div class="mt-4 flex justify-between items-center">
            <div class="flex justify-end gap-3">

                <!-- facebook -->
                <div>
                    <a :href="`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(backendShareUrl)}`"
                        target="_blank" rel="noopener noreferrer">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_39_2900)">
                                <path
                                    d="M24 12C24 5.37262 18.6274 0 12 0C5.37262 0 0 5.37262 0 12C0 17.9895 4.38825 22.954 10.125 23.8542V15.4688H7.07812V12H10.125V9.35625C10.125 6.34875 11.9166 4.6875 14.6576 4.6875C15.9705 4.6875 17.3438 4.92188 17.3438 4.92188V7.875H15.8306C14.3399 7.875 13.875 8.80003 13.875 9.74906V12H17.2031L16.6711 15.4688H13.875V23.8542C19.6117 22.954 24 17.9896 24 12Z"
                                    fill="#1877F2" />
                                <path
                                    d="M16.6711 15.4688L17.2031 12H13.875V9.74906C13.875 8.79994 14.3399 7.875 15.8306 7.875H17.3438V4.92188C17.3438 4.92188 15.9705 4.6875 14.6575 4.6875C11.9166 4.6875 10.125 6.34875 10.125 9.35625V12H7.07812V15.4688H10.125V23.8542C10.7453 23.9514 11.3722 24.0001 12 24C12.6278 24.0001 13.2547 23.9514 13.875 23.8542V15.4688H16.6711Z"
                                    fill="white" />
                            </g>
                            <defs>
                                <clipPath id="clip0_39_2900">
                                    <rect width="24" height="24" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </a>
                </div>
            </div>

            <!-- Type tag -->
            <div class="pb-1 border-b border-[#F94B65]">
                <span class="text-[#F94B65] text-[12px] font-bold">Music</span>
            </div>
        </div>

        <div class="flex items-center gap-2 py-1">
            <div>
                <!-- title -->
                <svg class="fill-white" width="16" height="17" viewBox="0 0 16 17" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M13.9999 2.5V10.8333C13.9999 11.4522 13.7541 12.0457 13.3165 12.4832C12.8789 12.9208 12.2854 13.1667 11.6666 13.1667C11.0477 13.1667 10.4543 12.9208 10.0167 12.4832C9.57909 12.0457 9.33325 11.4522 9.33325 10.8333C9.33325 10.2145 9.57909 9.621 10.0167 9.18342C10.4543 8.74583 11.0477 8.5 11.6666 8.5C12.0266 8.5 12.3666 8.58 12.6666 8.72667V4.81333L5.99992 6.23333V12.1667C5.99992 12.7855 5.75409 13.379 5.3165 13.8166C4.87892 14.2542 4.28542 14.5 3.66659 14.5C3.04775 14.5 2.45425 14.2542 2.01667 13.8166C1.57908 13.379 1.33325 12.7855 1.33325 12.1667C1.33325 11.5478 1.57908 10.9543 2.01667 10.5168C2.45425 10.0792 3.04775 9.83333 3.66659 9.83333C4.02659 9.83333 4.36659 9.91333 4.66659 10.06V4.5L13.9999 2.5Z" />
                </svg>


            </div>
            <span class="text-sm text-white font-semibold tracking-wider">{{ title }}</span>
        </div>



        <!-- # tags -->
        <div class="flex gap-2 items-center flex-wrap mt-4 mx-4 text-[#F94B65] text-[12px] font-semibold">
            <div v-for="(tag, index) in tags">
                <span>#{{ tag }}</span>
            </div>
        </div>

        <div class="flex justify-end gap-4">
            <div @click.stop="emits('edit')"
                class="active:bg-gray-700 bg-gray-800 hover:bg-bg-gray-500 transition cursor-pointer transition  px-4 py-1 text-[12px] text-white rounded-full border border-gray-300">

                <span>Edit</span>
            </div>
            <div @click.stop="emits('delete')"
                class="active:bg-[#F94B65] bg-[#F94B65] hover:bg-[#F94B65]/70 transition cursor-pointer transition  px-4 py-1 text-[12px] text-white rounded-full border border-gray-300">

                <span>Delete</span>
            </div>
        </div>

    </div>

</template>


<script setup>
import { defineProps, onMounted, ref } from 'vue';

const emits = defineEmits('delete');
const props = defineProps({
    date: String,
    vidURL: String,
    tags: Array,
    title: String,
    links: Object,
})

const backendShareUrl = ref("");

onMounted(() => {
    backendShareUrl.value = `${import.meta.env.VITE_BACKEND_BASE_URL}share/music/${props.id}`;
})
</script>