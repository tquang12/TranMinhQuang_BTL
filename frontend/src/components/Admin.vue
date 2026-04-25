<template>
  <div
    v-if="auth.role == 2 || auth.role == 3"
    class="flex h-screen overflow-hidden bg-brand-50 font-sans"
  >
    <aside
      class="w-64 bg-gradient-to-b from-brand-900 to-brand-800 text-white flex flex-col shadow-xl z-20 transition-all duration-300"
    >
      <div
        class="h-20 flex items-center justify-center border-b border-brand-700/50 shadow-sm"
      >
        <h1
          class="text-2xl font-black tracking-widest flex items-center gap-2 text-white drop-shadow-md"
        >
          <i class="fa-solid fa-shield-halved text-brand-300"></i>
          ADMIN
        </h1>
      </div>

      <nav class="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        <button
          v-for="item in menuItems"
          :key="item.id"
          @click="activeTab = item.id"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 group"
          :class="
            activeTab === item.id
              ? 'bg-white text-brand-900 shadow-md translate-x-1'
              : 'text-brand-100 hover:bg-brand-700/50 hover:text-white'
          "
        >
          <i
            class="fa-solid w-5 text-center transition-colors"
            :class="[
              item.icon,
              activeTab === item.id
                ? 'text-brand-600'
                : 'text-brand-400 group-hover:text-white',
            ]"
          >
          </i>
          {{ item.label }}
        </button>
      </nav>

      <div class="p-5 border-t border-brand-700/50">
        <RouterLink
          to="/"
          class="flex items-center gap-3 text-brand-200 hover:text-white transition-colors group"
        >
          <i
            class="fa-solid fa-arrow-right-from-bracket group-hover:-translate-x-1 transition-transform"
          ></i>
          <span class="font-medium">Về trang chủ</span>
        </RouterLink>
      </div>
    </aside>

    <main class="flex-1 relative overflow-x-hidden overflow-y-auto bg-brand-50">
      <div class="p-6 min-h-full">
        <TongQuan v-if="activeTab === 'tongQuan'" />
        <BookM v-else-if="activeTab === 'book'" />
        <NxbM v-else-if="activeTab === 'nxb'" />
        <TheLoaiM v-else-if="activeTab === 'theLoai'" />
        <MuonM v-else-if="activeTab === 'muon'" />
        <UserM v-else-if="activeTab === 'user'" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "../stores/auth.js";
import { RouterLink } from "vue-router";

// Import Components
import BookM from "../views/Books/BookM.vue";
import NxbM from "../views/NXB/NxbM.vue";
import UserM from "../views/NguoiDung/UserM.vue";
import MuonM from "../views/Muon/MuonM.vue";
import TheLoaiM from "../views/TheLoai/TheLoaiM.vue";
import TongQuan from "../views/TongQuan.vue";

const auth = useAuthStore();

// Quản lý trạng thái bằng 1 biến duy nhất thay vì 6 biến rườm rà
const activeTab = ref("tongQuan");

// Mảng cấu hình Menu giúp code HTML gọn gàng hơn
const menuItems = [
  { id: "tongQuan", label: "Tổng Quan", icon: "fa-chart-pie" },
  { id: "book", label: "Quản lý Sách", icon: "fa-book" },
  { id: "nxb", label: "Quản lý Nhà Xuất Bản", icon: "fa-building" },
  { id: "theLoai", label: "Quản lý Thể Loại", icon: "fa-layer-group" },
  { id: "muon", label: "Quản lý Mượn Sách", icon: "fa-hand-holding-hand" },
  { id: "user", label: "Quản lý Người Dùng", icon: "fa-users" }, // Đã sửa icon
];
</script>

<style scoped>
/* Hiệu ứng chuyển cảnh (fade) giữa các component */
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
