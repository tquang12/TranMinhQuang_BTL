<template>
  <div class="bg-brand-50 w-full min-h-screen pl-5">
    <div
      class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mx-5 pt-10"
    >
      <div>
        <h1 class="font-extrabold text-3xl text-brand-950">
          Quản lý mượn sách
        </h1>
        <p class="text-brand-600 mt-2 max-w-2xl">
          Quản lý toàn bộ đơn mượn trong hệ thống, bao gồm yêu cầu chờ duyệt,
          đơn đang mượn và đã hoàn thành.
        </p>
      </div>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4 w-full md:w-auto">
        <div
          @click="selectSection('all')"
          :class="[
            'rounded-3xl border p-4 shadow-sm cursor-pointer transition-all duration-200',
            activeSection === 'all'
              ? 'border-brand-800 bg-brand-800 text-white'
              : 'border-brand-200 bg-white text-brand-900 hover:border-brand-800',
          ]"
        >
          <p class="text-xs uppercase tracking-[0.2em]">Tất cả</p>
          <p class="text-3xl font-bold mt-2">{{ stats.all }}</p>
        </div>
        <div
          @click="selectSection('pending')"
          :class="[
            'rounded-3xl border p-4 shadow-sm cursor-pointer transition-all duration-200',
            activeSection === 'pending'
              ? 'border-yellow-500 bg-yellow-500 text-white'
              : 'border-brand-200 bg-white text-brand-900 hover:border-yellow-500',
          ]"
        >
          <p class="text-xs uppercase tracking-[0.2em]">Chờ duyệt</p>
          <p class="text-3xl font-bold mt-2">{{ stats.pending }}</p>
        </div>
        <div
          @click="selectSection('borrowing')"
          :class="[
            'rounded-3xl border p-4 shadow-sm cursor-pointer transition-all duration-200',
            activeSection === 'borrowing'
              ? 'border-brand-600 bg-brand-600 text-white'
              : 'border-brand-200 bg-white text-brand-900 hover:border-brand-600',
          ]"
        >
          <p class="text-xs uppercase tracking-[0.2em]">Đang mượn</p>
          <p class="text-3xl font-bold mt-2">{{ stats.borrowing }}</p>
        </div>
        <div
          @click="selectSection('completed')"
          :class="[
            'rounded-3xl border p-4 shadow-sm cursor-pointer transition-all duration-200',
            activeSection === 'completed'
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-brand-200 bg-white text-brand-900 hover:border-blue-600',
          ]"
        >
          <p class="text-xs uppercase tracking-[0.2em]">Hoàn thành</p>
          <p class="text-3xl font-bold mt-2">{{ stats.completed }}</p>
        </div>
      </div>
    </div>

    <div class="mx-5 mt-6 grid gap-4 md:grid-cols-3">
      <div class="rounded-3xl bg-white p-6 border border-brand-100 shadow-sm">
        <p class="text-sm uppercase tracking-[0.2em] text-brand-600">
          Trạng thái hiện tại
        </p>
        <p class="mt-3 text-lg text-brand-900">
          {{ sectionLabel }}
        </p>
        <p class="mt-2 text-sm text-brand-600">
          {{ sectionDescription }}
        </p>
      </div>
      <div
        class="rounded-3xl bg-brand-50 p-6 border border-brand-100 shadow-sm md:col-span-2"
      >
        <p class="font-bold text-brand-900">Lưu ý cho quản trị viên</p>
        <p class="mt-2 text-brand-600 text-sm">
          Các đơn chờ duyệt sẽ hiển thị rõ ràng hơn trong tab
          <span class="font-semibold">Chờ duyệt</span>. Kiểm tra số lượng sách
          và ngày trả trước khi xác nhận.
        </p>
      </div>
    </div>

    <div class="min-h-screen w-full mt-8">
      <AllDon v-if="activeSection === 'all'" />
      <ChoDuyet v-else-if="activeSection === 'pending'" />
      <DangMuon v-else-if="activeSection === 'borrowing'" />
      <HoanThanh v-else-if="activeSection === 'completed'" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import axios from "axios";
import AllDon from "./AllDon.vue";
import ChoDuyet from "./ChoDuyet.vue";
import HoanThanh from "./HoanThanh.vue";
import DangMuon from "./DangMuon.vue";

const activeSection = ref("all");
const stats = ref({ all: 0, pending: 0, borrowing: 0, completed: 0 });

const sectionLabel = computed(() => {
  switch (activeSection.value) {
    case "pending":
      return "Đơn chờ duyệt";
    case "borrowing":
      return "Đơn đang mượn";
    case "completed":
      return "Đơn đã hoàn thành";
    default:
      return "Tất cả đơn mượn";
  }
});

const sectionDescription = computed(() => {
  switch (activeSection.value) {
    case "pending":
      return "Hiển thị chi tiết các yêu cầu đang chờ duyệt để bạn có thể xử lý nhanh chóng.";
    case "borrowing":
      return "Các đơn khách đang mượn sách. Theo dõi thời hạn và số lượng trả.";
    case "completed":
      return "Các đơn đã hoàn thành và đã trả sách.";
    default:
      return "Xem tổng quan tất cả đơn mượn trong hệ thống.";
  }
});

const selectSection = (section) => {
  activeSection.value = section;
};

const loadStats = async () => {
  try {
    const [allRes, pendingRes, borrowingRes, completedRes] = await Promise.all([
      axios.get("http://localhost:3000/api/muon"),
      axios.get("http://localhost:3000/api/choduyet"),
      axios.get("http://localhost:3000/api/dangmuon"),
      axios.get("http://localhost:3000/api/hoanthanh"),
    ]);
    stats.value = {
      all: allRes.data.length,
      pending: pendingRes.data.length,
      borrowing: borrowingRes.data.length,
      completed: completedRes.data.length,
    };
  } catch (error) {
    console.error("Không thể tải thống kê mượn sách", error);
  }
};

onMounted(loadStats);
</script>
