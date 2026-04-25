<template>
  <div class="min-h-screen bg-brand-50/50 pb-20 font-sans">
    <div
      class="bg-white/95 backdrop-blur-md border-b border-brand-200 shadow-sm sticky top-16 z-30 pt-8 pb-6"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div
          class="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div>
            <h1 class="text-3xl font-black text-brand-900 drop-shadow-sm">
              Thế Giới Sách Của Chúng Tôi
            </h1>
            <p class="text-brand-600/80 font-medium text-sm mt-1">
              Tìm thấy {{ filteredProducts.length }} kết quả
            </p>
          </div>

          <div class="relative w-full md:w-[400px]">
            <i
              class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-brand-500"
            ></i>
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Tìm tên sách, tác giả..."
              class="w-full pl-12 pr-4 py-3 bg-brand-50 border border-brand-200 rounded-full focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all shadow-inner"
            />
          </div>
        </div>

        <div
          class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-end"
        >
          <div class="w-full">
            <label class="block text-sm font-bold text-brand-800 mb-2"
              >Nhà xuất bản</label
            >
            <select
              v-model="filter.nxb"
              class="w-full bg-brand-50 px-4 py-2.5 border border-brand-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-400 font-medium text-brand-900 cursor-pointer"
            >
              <option value="">Tất cả NXB</option>
              <option v-for="nxb in nxbsUnique" :key="nxb" :value="nxb">
                {{ nxb }}
              </option>
            </select>
          </div>

          <div class="w-full">
            <label class="block text-sm font-bold text-brand-800 mb-2"
              >Thể loại</label
            >
            <select
              v-model="filter.theloai"
              class="w-full bg-brand-50 px-4 py-2.5 border border-brand-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-400 font-medium text-brand-900 cursor-pointer"
            >
              <option value="">Tất cả thể loại</option>
              <option
                v-for="theLoai in theLoaiUnique"
                :key="theLoai"
                :value="theLoai"
              >
                {{ theLoai }}
              </option>
            </select>
          </div>

          <div class="w-full lg:col-span-2">
            <label class="block text-sm font-bold text-brand-800 mb-2"
              >Khoảng giá (VNĐ)</label
            >
            <div class="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Từ..."
                v-model="filter.minPrice"
                class="w-full bg-brand-50 px-4 py-2.5 border border-brand-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
              <span class="text-gray-400 font-bold">-</span>
              <input
                type="number"
                placeholder="Đến..."
                v-model="filter.maxPrice"
                class="w-full bg-brand-50 px-4 py-2.5 border border-brand-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
              <button
                @click="filter.resetFilters()"
                class="bg-brand-100 text-brand-700 hover:bg-brand-600 hover:text-white px-4 py-2.5 rounded-xl font-bold whitespace-nowrap transition-colors duration-300 shadow-sm border border-brand-200"
                title="Đặt lại bộ lọc"
              >
                <i class="fa-solid fa-rotate-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 mt-8">
      <div
        v-if="filteredProducts.length === 0"
        class="flex flex-col items-center justify-center py-20 text-brand-300"
      >
        <i class="fa-solid fa-folder-open text-6xl mb-4"></i>
        <p class="text-xl font-semibold text-brand-600">
          Không tìm thấy sách phù hợp!
        </p>
      </div>

      <div
        v-else
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
      >
        <div
          v-for="p in filteredProducts"
          :key="p._id"
          @click="openBookDetail(p)"
          class="group bg-white rounded-2xl border border-transparent p-3 transition-all duration-300 hover:border-brand-400 hover:shadow-xl hover:-translate-y-1.5 cursor-pointer flex flex-col h-full"
        >
          <div
            class="relative overflow-hidden rounded-xl aspect-[3/4] mb-3 bg-gray-50 flex justify-center items-center"
          >
            <img
              :src="p.COVER || '/placeholder.jpg'"
              alt="Ảnh bìa"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 shadow-sm"
              @error="(e) => (e.target.src = '/placeholder.jpg')"
            />
            <span
              v-if="p.THELOAI && p.THELOAI.TenTheLoai"
              class="absolute top-2 left-2 bg-brand-900/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase px-2 py-1 rounded-md"
            >
              {{ p.THELOAI.TenTheLoai }}
            </span>
          </div>

          <div class="flex flex-col flex-1 px-1">
            <h3
              class="font-bold text-brand-900 text-base line-clamp-2 group-hover:text-brand-600 transition-colors leading-snug mb-1"
              :title="p.TENSACH"
            >
              {{ p.TENSACH }}
            </h3>

            <p class="text-brand-500/80 text-xs font-semibold mb-1">
              {{ p.TACGIA || "Chưa rõ tác giả" }}
            </p>
            <p class="text-gray-400 text-xs font-medium mb-3">
              NXB: {{ p.MANXB?.TENNXB || "—" }}
            </p>

            <div
              class="mt-auto flex justify-between items-end border-t border-brand-50 pt-3"
            >
              <span class="text-brand-600 font-black text-lg">
                {{ p.DONGIA?.toLocaleString() }}₫
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <BookDetail
      v-if="selectedBook"
      :book="selectedBook"
      @close="closeBookDetail"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import axios from "axios";
import { useFilterStore } from "../../stores/auth";
import BookDetail from "./BookDetail.vue";

const products = ref([]);
const filter = useFilterStore();
const searchQuery = ref("");
const selectedBook = ref(null);

const nxbs = ref([]);
const theLoais = ref([]);
const nxbsUnique = ref([]);
const theLoaiUnique = ref([]);

onMounted(async () => {
  try {
    const book = await axios.get("http://localhost:3000/api/sach");
    products.value = book.data;

    const res = await axios.get("http://localhost:3000/api/nxb");
    nxbs.value = res.data;

    const res1 = await axios.get("http://localhost:3000/api/theloai");
    theLoais.value = res1.data;

    theLoaiUnique.value = [...new Set(theLoais.value.map((t) => t.TenTheLoai))];
    nxbsUnique.value = [...new Set(nxbs.value.map((n) => n.TENNXB))];
  } catch (err) {
    console.error(err);
  }
});

const filteredProducts = computed(() => {
  if (!products.value) return [];
  const rawMin = Number(filter.minPrice);
  const rawMax = Number(filter.maxPrice);
  const min = Number.isFinite(rawMin) ? rawMin : 0;
  const max = Number.isFinite(rawMax) && rawMax > 0 ? rawMax : 1_000_000_000; // Sửa số max lớn hơn để tìm giá cao không bị lỗi

  return products.value.filter((p) => {
    const query = searchQuery.value.trim().toLowerCase();
    const price = Number(p.DONGIA);
    const effectivePrice = Number.isFinite(price) ? price : 0;
    const priceOk = effectivePrice >= min && effectivePrice <= max;

    const matchesSearch =
      !query ||
      (p.TENSACH ?? "").toLowerCase().includes(query) ||
      (p.TACGIA ?? "").toLowerCase().includes(query) ||
      (p.THELOAI?.TenTheLoai ?? "").toLowerCase().includes(query) ||
      (p.MANXB?.TENNXB ?? "").toLowerCase().includes(query);

    return (
      (filter.nxb === "" || p.MANXB?.TENNXB === filter.nxb) &&
      (filter.theloai === "" || p.THELOAI?.TenTheLoai === filter.theloai) &&
      priceOk &&
      matchesSearch
    );
  });
});

const openBookDetail = (book) => {
  selectedBook.value = book;
  document.body.style.overflow = "hidden";
};

const closeBookDetail = () => {
  selectedBook.value = null;
  document.body.style.overflow = "auto";
};
</script>

<style scoped>
/* Cắt text dài quá 2 dòng */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
