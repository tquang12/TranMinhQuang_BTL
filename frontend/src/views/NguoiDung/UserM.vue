<template>
  <div class="bg-brand-50 w-full min-h-screen pl-5">
    <h1 class="font-extrabold text-2xl p-4 text-center mb-5 pt-10 text-brand-900">
      Quản Lí Người dùng
    </h1>
    <div class="flex mb-10">
      <div
        class="text-xl font-bold px-4 py-2 shadow-lg rounded-xl w-[30%] ml-5 cursor-pointer "
        @click="() => {user = true; staff = false}"
        :class="[user ? 'bg-brand-800 text-white' : 'bg-brand-100 text-brand-900']"      
      >
        Quản lí Độc giả
      </div>
      <div
        class="text-xl font-bold px-4 py-2 shadow-lg rounded-xl w-[40%] ml-5 cursor-pointer"
        @click="() => {user = false; staff = true}"
        :class="[staff ?  'bg-brand-800 text-white' : 'bg-brand-100 text-brand-900']"
      >
        Quản lí Nhân viên (chức năng cho Giám đốc)
      </div>
    </div>
    <div>
        <User v-if="user"/>

        <Staff v-if="staff"/>
    </div>
    
  </div>

</template>

<script setup>
import { ref} from "vue";
import User from "./User.vue";
import Staff from "./Staff.vue";

const user = ref(true);
const staff = ref(false);
</script>
