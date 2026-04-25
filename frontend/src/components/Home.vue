<template>
  <div class="overflow-x-hidden font-sans">
    <div
      class="bg-zoom min-h-screen md:min-h-[110vh] flex justify-center items-center flex-col relative z-10"
    >
      <p
        class="text-white font-black text-5xl md:text-6xl text-center drop-shadow-lg animate-scale-up z-10 relative"
      >
        Khơi nguồn tri thức mới mỗi ngày
      </p>
      <p
        class="text-white/90 font-medium text-lg md:text-xl text-center max-w-3xl px-4 pt-5 animate-scale-up z-10 relative drop-shadow-md"
      >
        Hãy đắm chìm vào thế giới của sách, cảm nhận những câu chuyện tuyệt vời
        từ những cuốn sách nhé!
      </p>

      <div
        @click="gotoBook"
        class="relative z-10 flex items-center bg-white/95 rounded-full shadow-lg border border-brand-200 w-[600px] max-w-[90vw] p-2 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:scale-[1.02] mt-8 cursor-pointer"
      >
        <button
          class="flex-1 bg-transparent text-gray-500 text-base md:text-lg px-4 focus:outline-none text-left truncate"
        >
          Tìm kiếm sách, thể loại, nhà xuất bản...
        </button>
        <button
          class="bg-brand-600 hover:bg-brand-700 text-white w-12 h-12 flex items-center justify-center rounded-full transition-all duration-200 shadow-md"
        >
          <i class="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>
    </div>

    <div class="p-6 md:p-10 bg-brand-50 min-h-screen">
      <h1
        class="text-3xl md:text-4xl font-extrabold text-brand-900 mb-10 flex items-center justify-center gap-3"
      >
        Sách Hay Nên Đọc
      </h1>

      <p
        v-if="loading"
        class="text-brand-700/80 text-lg text-center font-medium animate-pulse"
      >
        Đang tải dữ liệu...
      </p>
      <p v-else-if="error" class="text-red-500 text-lg font-medium text-center">
        {{ error }}
      </p>

      <div
        v-else
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
      >
        <div
          v-for="book in top12Books"
          :key="book._id"
          @click="openBookDetail(book)"
          class="group bg-white rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-brand-400 hover:shadow-xl hover:-translate-y-1 cursor-pointer flex flex-col h-full"
        >
          <div
            class="relative overflow-hidden rounded-xl aspect-[2/3] mb-4 bg-gray-50 flex justify-center items-center"
          >
            <img
              :src="book.COVER || '/placeholder.jpg'"
              alt="Ảnh bìa"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 shadow-sm"
              @error="(e) => (e.target.src = '/placeholder.jpg')"
            />
            <span
              v-if="book.THELOAI && book.THELOAI.TenTheLoai"
              class="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md"
            >
              {{ book.THELOAI.TenTheLoai }}
            </span>
          </div>

          <div class="flex flex-col flex-1 gap-1">
            <h3
              class="font-bold text-brand-900 text-lg line-clamp-2 group-hover:text-brand-600 transition-colors duration-300"
              :title="book.TENSACH"
            >
              {{ book.TENSACH }}
            </h3>

            <p class="text-gray-500 text-sm font-medium">
              {{ book.TACGIA || "Chưa rõ tác giả" }}
            </p>

            <div class="mt-auto flex justify-between items-end pt-3">
              <p class="text-brand-600 font-extrabold text-lg">
                {{ book.DONGIA }}₫
              </p>

              <p
                class="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded-md flex items-center gap-1"
              >
                <i class="fa-solid fa-fire text-orange-500"></i>
                {{ book.LUOTMUON || 0 }} lượt
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <section
      class="bg-brand-50 h-screen flex items-center justify-center p-4"
      ref="box"
      :class="[
        'transition-all duration-1000 transform',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16',
      ]"
    >
      <div
        class="bg-white flex flex-col-reverse md:flex-row items-center justify-between p-8 md:p-12 h-auto md:h-[85%] w-full max-w-7xl rounded-3xl border border-brand-200 shadow-lg"
      >
        <div class="w-full md:w-1/2 space-y-6 mt-8 md:mt-0 md:pr-10">
          <h1
            class="text-3xl md:text-5xl font-extrabold text-brand-950 leading-tight"
          >
            Đọc sách không giới hạn không gian, thời gian
          </h1>
          <p class="text-brand-800/80 leading-relaxed text-lg">
            Dễ dàng truy cập và tiếp nối nội dung trên bất kỳ thiết bị nào, với
            hệ thống đồng bộ giúp bạn không bỏ lỡ bất kỳ trang sách nào.
          </p>
          <button
            class="group flex items-center gap-2 bg-brand-600 text-white px-8 py-3.5 rounded-full shadow-lg hover:bg-brand-700 hover:shadow-brand-500/30 hover:-translate-y-1 transition-all duration-300 font-semibold"
          >
            <RouterLink to="/login">Đăng Ký Miễn Phí</RouterLink>
            <i
              class="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1"
            ></i>
          </button>
        </div>
        <div class="w-full md:w-1/2 flex justify-center">
          <div class="overflow-hidden rounded-2xl shadow-2xl w-full">
            <img
              src="../../public/images/section1.jpg"
              alt="Ảnh minh họa"
              class="w-full h-64 md:h-[60vh] object-cover transform transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>

    <section
      class="bg-brand-50 h-screen flex items-center justify-center p-4"
      ref="box1"
      :class="[
        'transition-all duration-1000 delay-100 transform',
        isVisible1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16',
      ]"
    >
      <div
        class="bg-white flex flex-col md:flex-row items-center justify-between p-8 md:p-12 h-auto md:h-[85%] w-full max-w-7xl rounded-3xl border border-brand-200 shadow-lg"
      >
        <div
          class="w-full md:w-1/2 flex justify-center mb-8 md:mb-0 md:pl-10 order-first md:order-last"
        >
          <div class="overflow-hidden rounded-2xl shadow-2xl w-full">
            <img
              src="../../public/images/section2.jpg"
              alt="Ảnh minh họa"
              class="w-full h-64 md:h-[60vh] object-cover transform transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
        <div class="w-full md:w-1/2 space-y-6 md:pr-10">
          <h1
            class="text-3xl md:text-5xl font-extrabold text-brand-950 leading-tight"
          >
            Khám phá chân trời tri thức mới
          </h1>
          <p class="text-brand-800/80 leading-relaxed text-lg">
            Những đầu sách mới liên tục được cập nhật. Với hệ thống quản lý
            thông minh, bạn dễ dàng tìm kiếm, học hỏi và không ngừng nâng cao
            hiểu biết của mình mỗi ngày.
          </p>
          <button
            class="group flex items-center gap-2 bg-brand-600 text-white px-8 py-3.5 rounded-full shadow-lg hover:bg-brand-700 hover:shadow-brand-500/30 hover:-translate-y-1 transition-all duration-300 font-semibold"
          >
            <RouterLink to="/login">Đăng Nhập Ngay</RouterLink>
            <i
              class="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1"
            ></i>
          </button>
        </div>
      </div>
    </section>

    <BookDetail
      v-if="selectedBook"
      :book="selectedBook"
      @close="closeBookDetail"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter, RouterLink } from "vue-router";
import axios from "axios";
import { useAuthStore } from "../stores/auth";
import BookDetail from "../views/Books/BookDetail.vue";

const auth = useAuthStore();
const router = useRouter();

const books = ref([]);
const loading = ref(true);
const error = ref(null);
const selectedBook = ref(null);

const box = ref(null);
const box1 = ref(null);
const isVisible = ref(false);
const isVisible1 = ref(false);

onMounted(async () => {
  try {
    const res = await axios.get("http://localhost:3000/api/sach");
    books.value = res.data;
  } catch (err) {
    error.value = "Không thể tải dữ liệu!";
  } finally {
    loading.value = false;
  }
});

const top12Books = computed(() => {
  if (!books.value || books.value.length === 0) return [];
  return [...books.value]
    .sort((a, b) => (b.LUOTMUON || 0) - (a.LUOTMUON || 0))
    .slice(0, 12);
});

const gotoBook = () => {
  router.push("/book");
};

const openBookDetail = (book) => {
  selectedBook.value = book;
  document.body.style.overflow = "hidden";
};

const closeBookDetail = () => {
  selectedBook.value = null;
  document.body.style.overflow = "auto";
};

onMounted(() => {
  const observer1 = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) isVisible.value = true;
    },
    { threshold: 0.2 },
  );

  const observer2 = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) isVisible1.value = true;
    },
    { threshold: 0.2 },
  );

  if (box.value) observer1.observe(box.value);
  if (box1.value) observer2.observe(box1.value);
});
</script>

<style scoped>
/* ============ Animation cho background chính ============ */
.bg-zoom {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.bg-zoom::before {
  content: "";
  position: absolute;
  inset: 0;
  background: url("../../public/images/images-home.jpg") center/cover no-repeat;
  transform: scale(1.5);
  animation: zoomBg 4s ease-out forwards;
  will-change: transform;
}

.bg-zoom::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  background: rgba(0, 0, 0, 0.4);
  pointer-events: none;
}

@keyframes zoomBg {
  to {
    transform: scale(1);
  }
}

@keyframes scale-up {
  0% {
    transform: translateY(20px) scale(0.9);
    opacity: 0;
  }
  100% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

.animate-scale-up {
  animation: scale-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Ẩn bớt nội dung bị dài (chỉ cho phép hiển thị 2 dòng) */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
