<template>
  <!-- policies card -->
  <div class="cursor-pointer">
    <div
      class="pl-4 pt-4 bg-white rounded-[16px] card_shadow border border-gray-200 space-y-4 transition hover:bg-gray-200 active:bg-gray-100">
      <div class="pr-4 space-y-4">
        <!-- title block -->
        <h3 class="text-[16px] lg:text-[24px] font-bold text-[#343434]">
          {{ title_eng }}</h3>

        <!-- logos session -->
        <div class="flex gap-4">
          <div v-for="(logo, index) in logos" :key="index">
            <div class="w-12 h-12">
              <img :src="logo" class="w-full h-full" alt="" />
            </div>
          </div>
        </div>

        <!-- date block -->
        <div class="text-right">
          <span class="text-[12px] lg:text-[14px] font-roboto text-black">{{ date }}</span>
        </div>

        <!-- Name of orgs -->
        <div>
          <h3 v-for="(org, index) in orgs" :key="index" class="text-[14px] lg:text-[16px] font-inter text-black">
            {{ org }}
          </h3>
        </div>
      </div>

      <!-- read more -->
      <div v-if="!isAdmin" class="flex justify-end">
        <div class="bg-[#F94B65] py-1 pl-2 pr-4 text-white rounded-tl-[16px] rounded-br-[16px] flex gap-2 items-center">
          <img src="/images/download-icon.svg" class="w-4 h-4" alt="" />
          <span>Save</span>
        </div>
      </div>
      <div v-else class="flex gap-4 pb-4">
        <div>
          <button
            class="bg-gray-500 hover:bg-gray-300 cursor-pointer transition text-white text-sm font-semibold px-4 py-2 rounded-lg">Edit</button>
        </div>
        <div><button @click.stop="emit('delete')"
            class="bg-[#F94B65] hover:bg-[#F94B65]/60 transition cursor-pointer text-white text-sm font-semibold px-4 py-2 rounded-lg">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title_eng: String,
  title_bur: String,
  orgs: Array,
  date: String,
  logos: Array,
  isAdmin: Boolean
})

const emit = defineEmits(['delete']);
</script>

<style scoped>
.card_shadow {
  box-shadow: 1px 1px 2px rgba(0, 0, 0, 0.25);
}
</style>
