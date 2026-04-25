<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <footer
    class="bg-brand-50 border-t border-brand-200 pt-16 pb-8 mt-auto font-sans"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        <div
          class="flex flex-col items-center md:items-start text-center md:text-left"
        >
          <RouterLink to="/" class="flex items-center gap-2 mb-4 group">
            <img
              src="../../public/images/favicon.ico"
              class="h-12 w-auto drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
              alt="Logo"
              @error="(e) => (e.target.src = '/placeholder.jpg')"
            />
            <span class="text-2xl font-black text-brand-900 tracking-tight">
              Thư Viện <span class="text-brand-600">Pro</span>
            </span>
          </RouterLink>
          <p class="text-brand-800/80 leading-relaxed max-w-sm">
            Lan tỏa tri thức, kết nối trái tim. Mang đến cho bạn trải nghiệm đọc
            sách tiện lợi và tuyệt vời nhất mọi lúc, mọi nơi.
          </p>
        </div>

        <div class="flex flex-col items-center md:items-start">
          <h3
            class="text-lg font-extrabold text-brand-950 mb-5 uppercase tracking-wider"
          >
            Điều hướng nhanh
          </h3>
          <ul class="flex flex-col gap-3">
            <li>
              <RouterLink
                to="/"
                class="text-brand-800 font-medium hover:text-brand-600 transition-all duration-300 flex items-center gap-2 group"
              >
                <i
                  class="fa-solid fa-chevron-right text-xs opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                ></i>
                <span class="group-hover:translate-x-1 transition-transform"
                  >Trang Chủ</span
                >
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/book"
                class="text-brand-800 font-medium hover:text-brand-600 transition-all duration-300 flex items-center gap-2 group"
              >
                <i
                  class="fa-solid fa-chevron-right text-xs opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                ></i>
                <span class="group-hover:translate-x-1 transition-transform"
                  >Khám Phá Sách</span
                >
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/login"
                class="text-brand-800 font-medium hover:text-brand-600 transition-all duration-300 flex items-center gap-2 group"
              >
                <i
                  class="fa-solid fa-chevron-right text-xs opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                ></i>
                <span class="group-hover:translate-x-1 transition-transform"
                  >Đăng Nhập</span
                >
              </RouterLink>
            </li>
          </ul>
        </div>

        <div class="flex flex-col items-center md:items-start">
          <h3
            class="text-lg font-extrabold text-brand-950 mb-5 uppercase tracking-wider"
          >
            Kết nối với chúng tôi
          </h3>
          <div class="flex gap-4">
            <a
              href="#"
              class="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-700 hover:bg-brand-600 hover:text-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <i class="fa-brands fa-facebook-f text-lg"></i>
            </a>
            <a
              href="#"
              class="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-700 hover:bg-brand-600 hover:text-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <i class="fa-brands fa-instagram text-lg"></i>
            </a>
            <a
              href="#"
              class="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-700 hover:bg-brand-600 hover:text-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <i class="fa-brands fa-tiktok text-lg"></i>
            </a>
          </div>

          <div class="mt-6 space-y-2 text-brand-800/80 text-sm font-medium">
            <p>
              <i class="fa-solid fa-envelope mr-2 text-brand-500"></i>
              hotro@thuvienpro.vn
            </p>
            <p>
              <i class="fa-solid fa-phone mr-2 text-brand-500"></i> 1900 1234 56
            </p>
          </div>
        </div>
      </div>

      <div
        class="mt-12 pt-8 border-t border-brand-200/60 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <p
          class="text-brand-600/70 text-sm font-medium text-center md:text-left"
        >
          &copy; 2026 Thư Viện Pro. Đã đăng ký bản quyền.
        </p>
        <div class="flex gap-4 text-sm text-brand-600/70 font-medium">
          <a href="#" class="hover:text-brand-800 transition-colors"
            >Chính sách bảo mật</a
          >
          <a href="#" class="hover:text-brand-800 transition-colors"
            >Điều khoản dịch vụ</a
          >
        </div>
      </div>
    </div>
  </footer>
</template>
