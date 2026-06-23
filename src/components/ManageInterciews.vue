<template>
    <div class="mx-12 my-12">
        <h1 class="text-gray-600 text-[24px] mb-12">Manage Interviews & Discussions</h1>
        <div class="space-y-4">
            <div class="flex flex-col gap-2">
                <label for="quote" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Quotes
                    :</label>
                <textarea type="text" id="quote" v-model="quote"
                    class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                    placeholder="Title of the policy paper (English)" required rows="3" />
            </div>

            <div class="flex flex-col gap-4">
                <!-- Switch for Facebook post -->
                <div class="flex items-center gap-3">
                    <!-- <img src="/images/logos_facebook.svg" alt=""> -->
                    <button type="button" @click="fbEnabled = !fbEnabled" :class="[
                        'relative inline-flex h-6 w-12 items-center rounded-full transition-colors duration-300 focus:outline-none',
                        fbEnabled ? 'bg-blue-900' : 'bg-gray-300'
                    ]">
                        <span
                            style="background-image: url('/images/logos_facebook.svg'); background-size: cover; background-repeat: no-repeat; background-position: center;"
                            :class="[
                                'inline-block h-4 w-4 transform rounded-full  transition-transform duration-300',
                                fbEnabled ? 'translate-x-6' : 'translate-x-1'
                            ]"></span>
                    </button>
                </div>
                <div class="flex flex-col gap-2">
                    <label for="fbMessage"
                        class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Facebook
                        Caption
                        :</label>
                    <textarea type="text" id="fbMessage" v-model="fbMsg"
                        class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600 h-[56px]"
                        placeholder="Caption for Facebook post" required rows="3" />
                </div>
            </div>
            <div class="flex flex-col gap-2">
                <label class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Video :
                </label>
                <input type="file" accept="video/*" multiple @change="handleVideoSelection"
                    class="border border-gray-500 rounded-lg p-2 text-sm text-gray-600" />

                <div class="flex justify-start gap-3 mt-2">
                    <div class="w-90 aspect-video rounded overflow-hidden border border-gray-300">
                        <video v-if="videoFilePreview" :src="videoFilePreview" controls
                            class="object-cover w-full h-full"></video>
                    </div>
                </div>
            </div>

            <div class="flex flex-col gap-2">
                <label for="name" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Person
                    :
                </label>
                <div class="flex gap-2">
                    <input type="text" v-model="person.name" placeholder="Enter Name" id="name"
                        class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500">
                    <input type="text" v-model="person.position" placeholder="Enter Position" id="Position"
                        class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500">
                    <input type="text" v-model="person.group" placeholder="Enter Group" id="Group"
                        class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500">
                    <button @click.stop="addPerson"
                        class="border border-[#F94B65] rounded-lg px-4 py-2 hover:bg-[#F94B65] hover:text-white transition cursor-pointer active:bg-[#F94B65]/70">Add</button>
                </div>

                <div class="grid grid-cols-12">
                    <div v-for="(person, idnex) in persons" class="col-span-3">
                        <div class="w-4 h-4 group cursor-pointer" @click.stop="persons.splice(index, 1)">
                            <svg class="w-full h-full" viewBox="0 0 16 16" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.5" y="0.5" width="15" height="15" rx="7.5"
                                    class="stroke-gray-700 group-hover:stroke-gray-500" />
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M4.98245 4.16041C4.87468 4.05632 4.73033 3.99872 4.58051 4.00002C4.43068 4.00132 4.28736 4.06142 4.18141 4.16737C4.07546 4.27332 4.01537 4.41664 4.01407 4.56646C4.01276 4.71629 4.07036 4.86063 4.17445 4.96841L7.19902 7.99298L4.17445 11.0175C4.11987 11.0703 4.07634 11.1333 4.04639 11.203C4.01644 11.2727 4.00068 11.3477 4.00002 11.4236C3.99936 11.4995 4.01382 11.5747 4.04255 11.645C4.07128 11.7152 4.11371 11.779 4.16737 11.8326C4.22102 11.8863 4.28482 11.9287 4.35505 11.9574C4.42527 11.9862 4.50052 12.0006 4.57639 12C4.65227 11.9993 4.72725 11.9836 4.79697 11.9536C4.86668 11.9237 4.92974 11.8801 4.98245 11.8255L8.00702 8.80098L11.0316 11.8255C11.1394 11.9296 11.2837 11.9872 11.4335 11.9859C11.5834 11.9846 11.7267 11.9245 11.8326 11.8186C11.9386 11.7126 11.9987 11.5693 12 11.4195C12.0013 11.2697 11.9437 11.1253 11.8396 11.0175L8.81502 7.99298L11.8396 4.96841C11.9437 4.86063 12.0013 4.71629 12 4.56646C11.9987 4.41664 11.9386 4.27332 11.8326 4.16737C11.7267 4.06142 11.5834 4.00132 11.4335 4.00002C11.2837 3.99872 11.1394 4.05632 11.0316 4.16041L8.00702 7.18498L4.98245 4.16041Z"
                                    class="fill-gray-700 group-hover:fill-gray-500" />
                            </svg>
                        </div>
                        <!-- Name flex -->
                        <div v-if="person.name" class="flex items-center gap-2 px-4 py-0">
                            <div>
                                <!-- Profile icon -->
                                <svg width="18" height="19" viewBox="0 0 18 19" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M9 7.72222C9.40856 7.72222 9.81311 7.64175 10.1906 7.4854C10.568 7.32906 10.911 7.09989 11.1999 6.811C11.4888 6.52211 11.7179 6.17914 11.8743 5.80168C12.0306 5.42422 12.1111 5.01967 12.1111 4.61111C12.1111 4.20255 12.0306 3.798 11.8743 3.42054C11.7179 3.04308 11.4888 2.70012 11.1999 2.41122C10.911 2.12233 10.568 1.89317 10.1906 1.73682C9.81311 1.58047 9.40856 1.5 9 1.5C8.17488 1.5 7.38356 1.82778 6.80011 2.41122C6.21667 2.99467 5.88889 3.78599 5.88889 4.61111C5.88889 5.43623 6.21667 6.22755 6.80011 6.811C7.38356 7.39445 8.17488 7.72222 9 7.72222ZM1 16.9667V17.5H17V16.9667C17 14.9756 17 13.98 16.6124 13.2191C16.2716 12.5501 15.7277 12.0062 15.0587 11.6653C14.2978 11.2778 13.3022 11.2778 11.3111 11.2778H6.68889C4.69778 11.2778 3.70222 11.2778 2.94133 11.6653C2.27234 12.0062 1.72843 12.5501 1.38756 13.2191C1 13.98 1 14.9756 1 16.9667Z"
                                        fill="gray" stroke="gray" stroke-width="2" stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>

                            </div>
                            <span class="text-sm text-gray-600 font-semibold tracking-wider">{{ person.name
                                }}</span>
                        </div>

                        <!-- Position icon -->
                        <div v-if="person.position" class="mt-4">
                            <div class="flex items-center gap-2 px-4 py-0">
                                <div>

                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M3.2 12.8H8V12.44C8 12.2133 7.93653 12.0032 7.8096 11.8096C7.68267 11.616 7.50613 11.4661 7.28 11.36C7.01333 11.24 6.74347 11.1501 6.4704 11.0904C6.19733 11.0307 5.9072 11.0005 5.6 11C5.2928 10.9995 5.00267 11.0296 4.7296 11.0904C4.45653 11.1512 4.18667 11.2411 3.92 11.36C3.69333 11.4667 3.51653 11.6168 3.3896 11.8104C3.26267 12.004 3.19947 12.2139 3.2 12.44V12.8ZM10.2 11.6H12.2C12.3733 11.6 12.5168 11.5432 12.6304 11.4296C12.744 11.316 12.8005 11.1728 12.8 11C12.7995 10.8272 12.7427 10.684 12.6296 10.5704C12.5165 10.4568 12.3733 10.4 12.2 10.4H10.2C10.0267 10.4 9.88347 10.4568 9.7704 10.5704C9.65733 10.684 9.60053 10.8272 9.6 11C9.59947 11.1728 9.65627 11.3163 9.7704 11.4304C9.88453 11.5445 10.0277 11.6011 10.2 11.6ZM5.6 10.4C5.93333 10.4 6.2168 10.2835 6.4504 10.0504C6.684 9.81733 6.80053 9.53387 6.8 9.2C6.79947 8.86613 6.68293 8.58293 6.4504 8.3504C6.21787 8.11787 5.9344 8.00107 5.6 8C5.2656 7.99893 4.9824 8.11573 4.7504 8.3504C4.5184 8.58507 4.4016 8.86827 4.4 9.2C4.3984 9.53173 4.5152 9.8152 4.7504 10.0504C4.9856 10.2856 5.2688 10.4021 5.6 10.4ZM10.2 9.2H12.2C12.3733 9.2 12.5168 9.1432 12.6304 9.0296C12.744 8.916 12.8005 8.7728 12.8 8.6C12.7995 8.4272 12.7427 8.284 12.6296 8.1704C12.5165 8.0568 12.3733 8 12.2 8H10.2C10.0267 8 9.88347 8.0568 9.7704 8.1704C9.65733 8.284 9.60053 8.4272 9.6 8.6C9.59947 8.7728 9.65627 8.91627 9.7704 9.0304C9.88453 9.14453 10.0277 9.20107 10.2 9.2ZM1.6 16C1.16 16 0.783467 15.8435 0.4704 15.5304C0.157333 15.2173 0.000533333 14.8405 0 14.4V5.6C0 5.16 0.1568 4.78347 0.4704 4.4704C0.784 4.15733 1.16053 4.00053 1.6 4H5.6V1.6C5.6 1.16 5.7568 0.783467 6.0704 0.4704C6.384 0.157333 6.76053 0.000533333 7.2 0H8.8C9.24 0 9.6168 0.1568 9.9304 0.4704C10.244 0.784 10.4005 1.16053 10.4 1.6V4H14.4C14.84 4 15.2168 4.1568 15.5304 4.4704C15.844 4.784 16.0005 5.16053 16 5.6V14.4C16 14.84 15.8435 15.2168 15.5304 15.5304C15.2173 15.844 14.8405 16.0005 14.4 16H1.6ZM7.2 5.6H8.8V1.6H7.2V5.6Z"
                                            fill="gray" />
                                    </svg>
                                </div>
                                <span class="text-sm text-gray-600 font-semibold tracking-wider">{{ person.position
                                    }}</span>
                            </div>
                        </div>

                        <!-- Group icon -->
                        <div class="mt-4">
                            <div class="flex items-center gap-2 px-4 py-0">
                                <div>

                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M10.6666 7.99999C9.98124 7.99999 9.31858 7.58272 8.79992 6.82545C8.29559 6.08681 7.98759 5.10181 7.93325 4.05272C7.87525 2.93363 8.12559 1.90454 8.63792 1.15454C9.15025 0.404545 9.86658 0 10.6666 0C11.4609 0 12.1792 0.411818 12.6899 1.16C13.2056 1.91545 13.4566 2.94272 13.3986 4.05227C13.3429 5.10272 13.0352 6.08727 12.5319 6.82499C12.0146 7.58272 11.3522 7.99999 10.6666 7.99999ZM15.0609 16H6.2726C6.1313 16.001 5.99171 15.9578 5.86458 15.8737C5.73745 15.7897 5.62615 15.6669 5.53927 15.515C5.4471 15.3503 5.38345 15.1593 5.35309 14.9562C5.32273 14.7532 5.32643 14.5435 5.36393 14.3427C5.6446 12.8059 6.33993 11.5314 7.37459 10.6573C8.29292 9.88181 9.46191 9.45453 10.6666 9.45453C11.8949 9.45453 13.0332 9.86362 13.9569 10.6386C14.9939 11.5082 15.6902 12.79 15.9695 14.3454C16.0066 14.5464 16.0099 14.7561 15.9792 14.959C15.9485 15.1619 15.8846 15.3527 15.7922 15.5173C15.7054 15.6685 15.5944 15.7906 15.4676 15.8743C15.3408 15.958 15.2017 16.001 15.0609 16ZM4.36661 8.18181C3.19361 8.18181 2.16228 6.69454 2.06662 4.86681C2.01928 3.93045 2.23328 3.06454 2.66662 2.42954C3.09528 1.80091 3.69994 1.45454 4.36661 1.45454C5.03327 1.45454 5.63327 1.80273 6.06426 2.435C6.50093 3.075 6.71426 3.93909 6.66426 4.86772C6.56859 6.69499 5.5376 8.18181 4.36661 8.18181ZM6.55526 9.61135C5.96893 9.22044 5.20793 9.02499 4.36694 9.02499C3.38494 9.02499 2.43128 9.37408 1.68129 10.0077C0.830958 10.7273 0.258961 11.775 0.0279619 13.04C-0.00584284 13.2219 -0.00904018 13.412 0.0186091 13.5958C0.0462584 13.7797 0.104039 13.9527 0.187628 14.1018C0.266943 14.2407 0.368555 14.3528 0.484648 14.4298C0.600742 14.5067 0.728224 14.5462 0.857291 14.5454H4.55727C4.61972 14.5454 4.68019 14.5155 4.72813 14.461C4.77607 14.4064 4.80844 14.3306 4.8196 14.2468C4.82327 14.2182 4.82794 14.1895 4.83327 14.1613C5.11594 12.6132 5.77827 11.305 6.75693 10.3514C6.79292 10.316 6.82187 10.2689 6.84116 10.2144C6.86044 10.1599 6.86945 10.0997 6.86737 10.0393C6.86528 9.97883 6.85217 9.92006 6.82922 9.86827C6.80626 9.81649 6.7742 9.77333 6.73593 9.74272C6.68359 9.7009 6.62359 9.65681 6.55526 9.61135Z"
                                            fill="gray" />
                                    </svg>

                                </div>
                                <span class="text-sm text-gray-600 font-semibold tracking-wider">{{ person.group
                                    }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="flex flex-col gap-2 items-stratch">
                <div class="flex justify-between">
                    <div class="flex flex-col gap-2">
                        <label for="tags"
                            class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">Tags :
                        </label>
                        <div class="flex gap-2">
                            <input type="text" v-model="tag" placeholder="tags" id="tags"
                                class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500">
                            <button @click.stop="addTag"
                                class="border border-[#F94B65] rounded-lg px-4 py-2 hover:bg-[#F94B65] hover:text-white transition cursor-pointer active:bg-[#F94B65]/70">Add</button>
                        </div>
                    </div>
                    <div class="flex flex-col gap-2">
                        <label for="type" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                            Type :
                        </label>
                        <select id="type" v-model="type"
                            class="border border-gray-500 rounded-lg p-2 focus:outline-none text-sm text-gray-600">
                            <option value="INTERVIEW">INTERVIEW</option>
                            <option value="DISCUSSION">Panel Discussion</option>
                        </select>
                    </div>
                </div>

                <div class="flex gap-2">
                    <div v-for="(org, index) in tags"
                        class="flex gap-2 items-center bg-gray-800 px-2 py-2 rounded-full">
                        <span class="text-sm text-white font-semibold">{{ org }}</span>
                        <div class="w-4 h-4 group cursor-pointer" @click.stop="tags.splice(index, 1)">
                            <svg class="w-full h-full" viewBox="0 0 16 16" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.5" y="0.5" width="15" height="15" rx="7.5"
                                    class="stroke-white group-hover:stroke-gray-300" />
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M4.98245 4.16041C4.87468 4.05632 4.73033 3.99872 4.58051 4.00002C4.43068 4.00132 4.28736 4.06142 4.18141 4.16737C4.07546 4.27332 4.01537 4.41664 4.01407 4.56646C4.01276 4.71629 4.07036 4.86063 4.17445 4.96841L7.19902 7.99298L4.17445 11.0175C4.11987 11.0703 4.07634 11.1333 4.04639 11.203C4.01644 11.2727 4.00068 11.3477 4.00002 11.4236C3.99936 11.4995 4.01382 11.5747 4.04255 11.645C4.07128 11.7152 4.11371 11.779 4.16737 11.8326C4.22102 11.8863 4.28482 11.9287 4.35505 11.9574C4.42527 11.9862 4.50052 12.0006 4.57639 12C4.65227 11.9993 4.72725 11.9836 4.79697 11.9536C4.86668 11.9237 4.92974 11.8801 4.98245 11.8255L8.00702 8.80098L11.0316 11.8255C11.1394 11.9296 11.2837 11.9872 11.4335 11.9859C11.5834 11.9846 11.7267 11.9245 11.8326 11.8186C11.9386 11.7126 11.9987 11.5693 12 11.4195C12.0013 11.2697 11.9437 11.1253 11.8396 11.0175L8.81502 7.99298L11.8396 4.96841C11.9437 4.86063 12.0013 4.71629 12 4.56646C11.9987 4.41664 11.9386 4.27332 11.8326 4.16737C11.7267 4.06142 11.5834 4.00132 11.4335 4.00002C11.2837 3.99872 11.1394 4.05632 11.0316 4.16041L8.00702 7.18498L4.98245 4.16041Z"
                                    class="fill-white group-hover:fill-gray-300" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex flex-col gap-2 items-start">
                <label for="date" class="text-sm text-gray-600 font-semibold border-l-4 pl-2 border-[#F94B65]">
                    Date :
                </label>
                <input type="date" id="date" v-model="date"
                    class="border border-gray-600 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:border-gray-500" />
            </div>

            <div class="pt-6">
                <button @click="uploadPolicy"
                    class="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
                    :disabled="loading">
                    {{ loading ? 'Uploading...' : 'Save' }} <span v-if="progress">{{ progress }}%</span>
                </button>
            </div>
        </div>


    </div>
</template>

<script setup>
import { onBeforeMount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStrategicStore } from '@/stores/strategicStore';

const route = useRoute();
const strategicStore = useStrategicStore();
// form fields

const tag = ref('');
const tags = ref([]);
const type = ref("INTERVIEW")
const persons = ref([])
const person = ref({
    name: '',
    position: "",
    group: ''
})
const date = ref("");
const quote = ref("")
const fbMsg = ref("");
const fbEnabled = ref(false);
const videoFile = ref(null) // will store File objects
const videoFilePreview = ref(null)
const progress = ref(0);
const loading = ref(false)
const isLoaded = ref(false);

const router = useRouter();

onBeforeMount(async () => {
    if (route.params.id) {
        if (!strategicStore.interviews.length) {
            await strategicStore.fetchInterviewAll();
        }

        let interview = strategicStore.interviews.find(int => {
            return int.id === parseInt(route.params.id);
        })
        console.log(interview);

        date.value = interview.date;
        quote.value = interview.quote;
        persons.value = JSON.parse(interview.persons);
        tags.value = JSON.parse(interview.tags);
        type.value = interview.type;
        videoFilePreview.value = interview.videoFile;
    } else {
        isLoaded.value = true;
    }
})

function addTag() {

    if (tag.value) {
        tags.value.push(tag.value);
        tag.value = '';
    }
}

function addPerson() {

    if (person.value.name && person.value.position && person.value.group) {
        persons.value.push({
            name: person.value.name,
            position: person.value.position,
            group: person.value.group
        })

        person.value = {
            name: "",
            position: "",
            group: ""
        }
    }

}

function handleVideoSelection(event) {
    const file = event.target.files[0]
    if (!file) return

    // Revoke previous preview to free memory
    if (videoFilePreview.value) {
        URL.revokeObjectURL(videoFilePreview.value)
    }

    videoFile.value = file
    videoFilePreview.value = URL.createObjectURL(file)

    // Optional: if you want to immediately upload
    // uploadVideo(file)
}

async function uploadPolicy() {
    if (!videoFile.value && !route.params.id) {
        alert('Video file is required!')
        return
    }

    const formData = new FormData()
    formData.append('quote', quote.value)
    formData.append('type', type.value)
    formData.append('date', date.value)

    if (videoFile.value) {
        formData.append("videoFile", videoFile.value);

        const thumbnailBlob = await generateThumbnail(videoFile.value);
        formData.append('thumbnail', thumbnailBlob, 'thumbnail.jpg');
    }

    // if (persons.value.length) {
    //     persons.value.forEach((person, i) => {
    //         formData.append(`persons[${i}]`, person);
    //     })
    // }

    formData.append('persons', JSON.stringify(persons.value));
    formData.append('tags', JSON.stringify(tags.value));

    // if (tags.value.length) {
    //     tags.value.forEach((tag, i) => {
    //         formData.append(`tags[${i}]`, tag);
    //     })
    // }

    try {

        loading.value = true

        if (route.params.id) {
            formData.append('_method', 'PUT');

            await strategicStore.updateInterview(route.params.id, formData, (event) => {
                if (event.total) {
                    progress.value = Math.round((event.loaded * 100) / event.total)
                }
            }).then(res => {
                router.push({ name: "InterviewList" });
            })
        } else {

            formData.append('FbEnabled', fbEnabled.value ? 1 : 0);
            formData.append('FbMessage', fbMsg.value);

            await strategicStore.cerateInterview(formData, (event) => {
                if (event.total) {
                    progress.value = Math.round((event.loaded * 100) / event.total)
                }
            }).then(res => {
                router.push({ name: "InterviewList" });
            })
        }
    } catch (err) {
        console.error("Upload error:", err)

        // ✅ Detect 413 error here
        if (err?.response?.status === 413) {
            alert("File is too large. The server rejected the upload.")
        }
    } finally {
        loading.value = false
    }
}


async function generateThumbnail(videoFile) {
    return new Promise((resolve, reject) => {
        const videoElement = document.createElement('video');
        videoElement.src = URL.createObjectURL(videoFile);
        videoElement.crossOrigin = "anonymous";
        videoElement.muted = true; // required for autoplay

        videoElement.addEventListener('loadeddata', () => {
            // Seek to 5 seconds or fallback to 1 second
            videoElement.currentTime = 3;
        });

        videoElement.addEventListener('seeked', () => {
            const canvas = document.createElement('canvas');
            canvas.width = videoElement.videoWidth;
            canvas.height = videoElement.videoHeight;

            const ctx = canvas.getContext('2d');
            ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);

            canvas.toBlob(
                (blob) => {
                    resolve(blob);
                },
                'image/jpeg',
                0.8
            );
        });

        videoElement.onerror = () => reject("Error generating thumbnail");
    });
}

</script>