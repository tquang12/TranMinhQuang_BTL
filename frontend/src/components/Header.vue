<script setup>
import { RouterLink } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { ref } from "vue";

const auth = useAuthStore();

const open = ref(false);

const onLogout = () => {
  auth.logout();
  open.value = false;
};
</script>

<template>
  <header
    class="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md shadow-sm border-b border-brand-100 transition-all duration-300"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16 relative">
        <div class="flex items-center gap-10">
          <RouterLink to="/" class="flex-shrink-0 flex items-center group">
            <img
              src="../../public/images/favicon.ico"
              class="h-10 w-auto drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
              alt="Logo"
            />
          </RouterLink>

          <ul class="hidden md:flex gap-8">
            <li>
              <RouterLink
                to="/"
                class="text-brand-800 font-bold hover:text-brand-600 transition-colors py-2 relative group"
              >
                Trang Chủ
                <span
                  class="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-600 transition-all duration-300 group-hover:w-full"
                ></span>
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/book"
                class="text-brand-800 font-bold hover:text-brand-600 transition-colors py-2 relative group"
              >
                Sách
                <span
                  class="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-600 transition-all duration-300 group-hover:w-full"
                ></span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <div class="flex items-center">
          <RouterLink
            v-if="!auth.isLoggedIn"
            to="/login"
            class="bg-brand-600 text-white font-bold px-5 py-2.5 rounded-full hover:bg-brand-700 hover:shadow-md transition-all duration-300 flex items-center gap-2"
          >
            <i class="fa-solid fa-user"></i> Đăng Nhập
          </RouterLink>

          <div v-else class="relative">
            <button
              @click="open = !open"
              class="flex items-center gap-2 text-brand-900 px-4 py-2 rounded-full font-bold hover:bg-brand-50 transition-colors focus:outline-none"
            >
              <span>{{ auth.user?.name || "Người dùng" }}</span>
              <i
                class="fa-solid fa-caret-down transition-transform duration-300 text-brand-600"
                :class="open ? 'rotate-180' : 'rotate-0'"
              ></i>
            </button>

            <transition name="fade-down">
              <div
                v-if="open"
                class="absolute right-0 mt-3 w-56 bg-white border border-brand-100 shadow-xl rounded-xl py-2 z-50 text-brand-900"
              >
                <RouterLink
                  v-if="auth.role == 1"
                  to="/profile"
                  @click="open = false"
                  class="flex items-center px-4 py-3 hover:bg-brand-50 hover:text-brand-600 transition-colors font-medium"
                >
                  <i class="fa-solid fa-user w-6 text-brand-500"></i> Thông tin
                  cá nhân
                </RouterLink>

                <RouterLink
                  v-if="auth.role == 1"
                  to="/history"
                  @click="open = false"
                  class="flex items-center px-4 py-3 hover:bg-brand-50 hover:text-brand-600 transition-colors font-medium"
                >
                  <i
                    class="fa-solid fa-clock-rotate-left w-6 text-brand-500"
                  ></i>
                  Lịch sử Mượn
                </RouterLink>

                <RouterLink
                  v-if="auth.role == 2 || auth.role == 3"
                  to="/admin"
                  @click="open = false"
                  class="flex items-center px-4 py-3 hover:bg-brand-50 hover:text-brand-600 transition-colors font-medium"
                >
                  <i class="fa-solid fa-shield-halved w-6 text-brand-500"></i>
                  Trang quản lý
                </RouterLink>

                <div v-if="auth.role == 1" class="h-px bg-gray-100 my-1"></div>
                <div
                  v-if="auth.role == 2 || auth.role == 3"
                  class="h-px bg-gray-100 my-1"
                ></div>

                <button
                  @click="onLogout"
                  class="flex items-center w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors font-bold"
                >
                  <i class="fa-solid fa-right-from-bracket w-6"></i> Đăng Xuất
                </button>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Hiệu ứng Dropdown mượt mà */
.fade-down-enter-active,
.fade-down-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.fade-down-enter-from,
.fade-down-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}
</style>
