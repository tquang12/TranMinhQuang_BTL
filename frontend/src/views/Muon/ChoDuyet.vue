<template>
  <div class="mx-5">
    <div
      class="rounded-3xl bg-white p-6 shadow-lg border border-brand-100 mb-6"
    >
      <div
        class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <p
            class="text-xs uppercase tracking-[0.3em] text-brand-600 font-semibold"
          >
            Đơn mượn chờ duyệt
          </p>
          <h2 class="text-3xl font-bold text-brand-950 mt-2">
            {{ books.length }} yêu cầu đang chờ xử lý
          </h2>
          <p class="mt-3 text-brand-600 max-w-2xl">
            Các đơn chờ duyệt của khách hàng được hiển thị rõ ràng bên dưới. Vui
            lòng kiểm tra số lượng, thông tin độc giả và ngày trả trước khi
            duyệt hoặc từ chối mỗi yêu cầu.
          </p>
        </div>
        <div
          class="rounded-3xl bg-brand-50 p-4 border border-brand-200 text-brand-900"
        >
          <p class="font-semibold text-brand-800">Lưu ý quan trọng</p>
          <p class="text-sm text-brand-600 mt-2">
            Nếu sách còn lại bằng 0, đơn sẽ được đánh dấu cảnh báo để bạn không
            duyệt nhầm.
          </p>
        </div>
      </div>
    </div>

    <div
      class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6"
    >
      <input
        v-model="query"
        type="text"
        placeholder="Tìm kiếm theo tên sách hoặc username..."
        class="flex-1 border border-brand-200 rounded-full px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
      />
      <div class="flex gap-3">
        <button
          @click="fetchData"
          class="rounded-full bg-brand-600 text-white px-5 py-3 font-semibold shadow-sm hover:bg-brand-700 transition"
        >
          Làm mới
        </button>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full bg-white rounded-3xl overflow-hidden shadow-sm">
        <thead class="bg-brand-900 text-white">
          <tr>
            <th class="px-5 py-4 text-left text-sm uppercase tracking-[0.15em]">
              Khách hàng
            </th>
            <th class="px-5 py-4 text-left text-sm uppercase tracking-[0.15em]">
              Tên sách
            </th>
            <th class="px-5 py-4 text-left text-sm uppercase tracking-[0.15em]">
              Số lượng
            </th>
            <th class="px-5 py-4 text-left text-sm uppercase tracking-[0.15em]">
              Ngày mượn
            </th>
            <th class="px-5 py-4 text-left text-sm uppercase tracking-[0.15em]">
              Ngày trả
            </th>
            <th class="px-5 py-4 text-left text-sm uppercase tracking-[0.15em]">
              Trạng thái
            </th>
            <th class="px-5 py-4 text-left text-sm uppercase tracking-[0.15em]">
              Hành động
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in filteredData"
            :key="item._id"
            class="border-b last:border-0 hover:bg-brand-50"
          >
            <td class="px-5 py-4">
              <div class="font-semibold text-brand-900">
                {{ item.MaDocGia?.Username || "Khách lạ" }}
              </div>
              <div class="text-sm text-brand-600">
                {{ item.MaDocGia?.Ho || "" }} {{ item.MaDocGia?.Ten || "" }}
              </div>
            </td>
            <td class="px-5 py-4">
              <div class="font-semibold text-brand-900">
                {{ item.MaSach?.TENSACH || "Không rõ" }}
              </div>
              <div class="text-sm text-brand-600">
                NXB: {{ item.MaSach?.MANXB?.TENNXB || "Chưa rõ" }}
              </div>
            </td>
            <td class="px-5 py-4">
              <span
                :class="[
                  'inline-flex rounded-full px-3 py-1 text-sm font-semibold',
                  item.MaSach?.SOLUONG > 0
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-red-100 text-red-700',
                ]"
              >
                {{ item.MaSach?.SOLUONG ?? 0 }} còn
              </span>
            </td>
            <td class="px-5 py-4 text-brand-700">
              {{ formatDate(item.NgayMuon) }}
            </td>
            <td class="px-5 py-4 text-brand-700">
              {{ formatDate(item.NgayTra) }}
            </td>
            <td class="px-5 py-4">
              <span
                class="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-800"
              >
                Chờ duyệt
              </span>
            </td>
            <td class="px-5 py-4 flex gap-2 flex-wrap">
              <button
                @click="duyetDon(item._id)"
                class="rounded-full bg-brand-600 px-4 py-2 text-white text-sm font-semibold hover:bg-brand-700 transition"
              >
                Duyệt
              </button>
              <button
                @click="
                  () => {
                    tuChoi = true;
                    donMuon = item._id;
                  }
                "
                class="rounded-full bg-red-600 px-4 py-2 text-white text-sm font-semibold hover:bg-red-700 transition"
              >
                Từ chối
              </button>
            </td>
          </tr>
          <tr v-if="!loading && filteredData.length === 0">
            <td colspan="7" class="px-5 py-10 text-center text-brand-600">
              Không tìm thấy yêu cầu chờ duyệt nào phù hợp.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      v-if="loading"
      class="mt-6 rounded-3xl bg-white p-6 border border-brand-100 shadow-sm text-center text-brand-600"
    >
      Đang tải đơn chờ duyệt...
    </div>

    <div
      v-if="error"
      class="mt-6 rounded-3xl bg-red-50 p-6 border border-red-200 text-red-700 shadow-sm"
    >
      {{ error }}
    </div>

    <TuChoi
      v-if="tuChoi"
      :donMuon="donMuon"
      @close="
        () => {
          tuChoi = false;
          fetchData();
        }
      "
    />
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { onMounted } from "vue";
import axios from "axios";
import TuChoi from "./TuChoi.vue";

const books = ref([]);
const loading = ref(true);
const error = ref(null);
const tuChoi = ref(false);
const donMuon = ref("");
const query = ref("");

const formatDate = (value) => {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("vi-VN");
};

const fetchData = async () => {
  loading.value = true;
  error.value = null;
  try {
    const res = await axios.get("http://localhost:3000/api/choduyet");
    books.value = res.data;
  } catch (err) {
    error.value = "Không thể tải dữ liệu đơn chờ duyệt.";
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchData);

const filteredData = computed(() => {
  if (!query.value) return books.value;
  return books.value.filter((item) => {
    return [
      item.MaSach?.TENSACH,
      item.MaDocGia?.Username,
      item.MaDocGia?.Ho,
      item.MaDocGia?.Ten,
    ]
      .filter(Boolean)
      .some((field) => field.toLowerCase().includes(query.value.toLowerCase()));
  });
});

const duyetDon = async (id) => {
  try {
    const res = await axios.put(`http://localhost:3000/api/choduyet/${id}`);
    alert(res.data.message);
    fetchData();
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Duyệt đơn thất bại.");
  }
};
</script>
