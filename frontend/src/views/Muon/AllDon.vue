<template>
  <div>
    <div>
      <input
        v-model="query"
        type="text"
        placeholder="Tìm kiếm đơn mượn..."
        class="ml-5 border pl-4 py-4 rounded-xl w-[95%]"
      />
      <!-- <button
        @click="addBook = true"
        class="bg-blue-600 hover:bg-blue-800 px-2 py-4 w-[23%] ml-5 rounded-xl font-bold text-gray-100"
      >
        Thêm Nhân Viên +
      </button> -->
    </div>

    <div class="overflow-y-auto h-[30%] w-[100%]">
      <table class="mx-5 my-5 w-[95%]">
        <thead class="bg-brand-800 text-white">
          <tr>
            <th class="px-4 py-2 text-left rounded-tl-2xl">Username</th>
            <th class="px-4 py-2 text-left">Tên Sách</th>
            <th class="px-4 py-2 text-left">Ngày Đăng ký</th>
            <th class="px-4 py-2 text-left">Ngày Trả</th>
            <th class="px-4 py-2 text-left">Trạng Thái</th>
            <th class="px-4 py-2 text-left rounded-tr-2xl">Hành động</th>
          </tr>
        </thead>
        <tbody class="bg-white">
          <tr
            v-for="item in filteredData"
            :key="item._id"
            class="hover:bg-brand-100"
          >
            <td class="border-b px-4 py-2">
              {{ item.MaDocGia?.Username || "-" }}
            </td>
            <td class="border-b px-4 py-2">{{ item.MaSach?.TENSACH }}</td>
            <td class="border-b px-4 py-2 w-[20%]">
              {{ new Date(item.NgayMuon).toLocaleDateString("vi-VN") }}
            </td>
            <td class="border-b px-4 py-2 w-[20%] mx-auto">
              {{ new Date(item.NgayTra).toLocaleDateString("vi-VN") }}
            </td>
            <td
              v-if="item.TrangThai == 0"
              class="border-b px-4 py-2 w-[10%] mx-auto bg-yellow-500 font-bold text-sm"
            >
              Chờ duyệt
            </td>
            <td
              v-else-if="item.TrangThai == 1"
              class="border-b px-4 py-2 w-[10%] mx-auto bg-green-300 font-bold text-sm"
            >
              Chưa lấy sách
            </td>
            <td
              v-else-if="item.TrangThai == 2"
              class="border-b px-4 py-2 w-[10%] mx-auto bg-green-500 font-bold text-sm"
            >
              Đang Mượn
            </td>
            <td
              v-else-if="item.TrangThai == 3"
              class="border-b px-4 py-2 w-[10%] mx-auto bg-red-600 font-bold text-sm"
            >
              Từ chối
            </td>
            <td
              v-else-if="item.TrangThai == 4"
              class="border-b px-4 py-2 w-[10%] mx-auto bg-blue-600 font-bold text-sm"
            >
              Hoàn Thành
            </td>
            <td class="border-b px-4 py-2 flex gap-2">
              <button
                v-if="item.TrangThai == 0"
                @click="duyetDon(item._id)"
                class="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
              >
                Duyệt
              </button>
              <button
                v-if="item.TrangThai == 0"
                @click="
                  () => {
                    showTuChoi = true;
                    donMuon = item._id;
                  }
                "
                class="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
              >
                Từ chối
              </button>
              <button
                v-if="item.TrangThai == 1"
                @click="daLaySach(item._id)"
                class="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                Đã lấy sách
              </button>
              <button
                v-if="item.TrangThai == 2"
                @click="traSach(item._id)"
                class="px-3 py-1 bg-purple-600 text-white text-sm rounded hover:bg-purple-700"
              >
                Trả sách
              </button>
            </td>
          </tr>
          <tr v-if="filteredData.length === 0 && !loading">
            <td colspan="6" class="text-center p-4">Không có Đơn mượn!</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Loading state -->
    <div
      v-if="loading"
      class="mx-5 mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg"
    >
      <p class="text-blue-700">Đang tải danh sách đơn mượn...</p>
    </div>

    <!-- Error state -->
    <div
      v-if="error"
      class="mx-5 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg"
    >
      <p class="text-red-700">{{ error }}</p>
      <button
        @click="fetchData"
        class="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Thử lại
      </button>
    </div>
  </div>

  <TuChoi
    v-if="showTuChoi"
    :donMuon="donMuon"
    @close="
      () => {
        showTuChoi = false;
        fetchData();
      }
    "
  />
</template>

<script setup>
import { ref, computed } from "vue";
import { onMounted } from "vue";
import axios from "axios";
import TuChoi from "./TuChoi.vue";

const books = ref([]);
const loading = ref(true);
const error = ref(null);
const addBook = ref(null);
const showTuChoi = ref(false);
const donMuon = ref("");

onMounted(async () => {
  try {
    const res = await axios.get("http://localhost:3000/api/muon");
    books.value = res.data;
  } catch (err) {
    error.value = "Không thể tải dữ liệu!";
  } finally {
    loading.value = false;
  }
});

const fetchData = async () => {
  loading.value = true;
  error.value = null;
  try {
    const res = await axios.get("http://localhost:3000/api/muon");
    books.value = res.data;
  } catch (err) {
    error.value = "Không thể tải dữ liệu!";
  } finally {
    loading.value = false;
  }
};

const query = ref("");

const filteredData = computed(() => {
  if (!query.value) return books.value;
  return books.value.filter(
    (item) =>
      item.MaSach?.TENSACH.toLowerCase().includes(query.value.toLowerCase()) ||
      item.MaDocGia.Username.toLowerCase().includes(query.value.toLowerCase()),
  );
});

const showEditModal = ref(false);
const selectedBookId = ref(null);

// Hàm khi click vào icon chỉnh sửa
const editBook = (id) => {
  selectedBookId.value = id; // lưu _id sách
  showEditModal.value = true; // mở modal/component con
};

// Duyệt đơn mượn
const duyetDon = async (id) => {
  try {
    const res = await axios.put(`http://localhost:3000/api/choduyet/${id}`);
    alert(res.data.message);
    fetchData();
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Duyệt đơn thất bại");
  }
};

// Đã lấy sách
const daLaySach = async (id) => {
  try {
    const res = await axios.put(`http://localhost:3000/api/dalaysach/${id}`);
    alert(res.data.message);
    fetchData();
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Cập nhật thất bại");
  }
};

// Trả sách
const traSach = async (id) => {
  try {
    const res = await axios.put(`http://localhost:3000/api/dangmuon/${id}`);
    alert(res.data.message);
    fetchData();
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Trả sách thất bại");
  }
};
</script>
