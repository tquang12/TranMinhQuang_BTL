<template>
  <div class="bg-brand-50 w-full min-h-screen pl-5">
    <h1
      class="font-extrabold text-2xl p-4 text-center mb-5 pt-10 text-brand-900"
    >
      Quản Lí Sách
    </h1>
    <!-- <div
      class="text-xl font-bold text-gray-500 bg-white px-4 py-6 shadow-lg rounded-xl w-[20%] ml-5"
    >
      Số sách hiện có :
      <span class="text-red-700 font-bold text-2xl">{{ 4 }}</span>
    </div> -->
    <div>
      <input
        v-model="query"
        type="text"
        placeholder="Tìm kiếm sách..."
        class="ml-5 border border-brand-200 pl-4 py-4 rounded-xl w-[70%] bg-white"
      />
      <button
        @click="addBook = true"
        class="bg-brand-700 hover:bg-brand-800 px-2 py-4 w-[23%] ml-5 rounded-xl font-bold text-white"
      >
        Thêm Sách mới +
      </button>
    </div>

    <div class="ml-5 mt-4">
      <p v-if="loading" class="text-brand-600 font-semibold">
        Đang tải danh sách sách...
      </p>
      <p v-if="error" class="text-red-600 font-semibold">{{ error }}</p>
    </div>

    <div class="flex ml-5 mt-5 gap-5">
      <button
        @click="filterStatus = 'all'"
        :class="[
          'px-3 py-2 rounded-md font-semibold',
          filterStatus === 'all'
            ? 'bg-brand-800 text-white'
            : 'bg-brand-100 text-brand-900',
        ]"
      >
        Tất cả
      </button>
      <button
        @click="filterStatus = 'active'"
        :class="[
          'px-3 py-2 rounded-md font-semibold',
          filterStatus === 'active'
            ? 'bg-brand-800 text-white'
            : 'bg-brand-100 text-brand-900',
        ]"
      >
        Hiện có
      </button>
      <button
        @click="filterStatus = 'deleted'"
        :class="[
          'px-3 py-2 rounded-md font-semibold',
          filterStatus === 'deleted'
            ? 'bg-brand-800 text-white'
            : 'bg-brand-100 text-brand-900',
        ]"
      >
        Đã xóa
      </button>
    </div>

    <div class="overflow-y-auto h-[30%] w-[100%]">
      <table class="mx-5 my-5 w-[95%]">
        <thead class="bg-brand-800 text-white">
          <tr>
            <th class="px-4 py-2 text-left rounded-tl-2xl">Tên Sách</th>
            <th class="px-4 py-2 text-left">Tác giả</th>
            <th class="px-4 py-2 text-left">Thể loại</th>
            <th class="px-4 py-2 text-left">NXB</th>
            <th class="px-4 py-2 text-left">Số lượng còn</th>
            <th class="px-4 py-2 text-left">Lượt mượn</th>
            <th class="px-4 py-2 text-left rounded-tr-2xl">Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in filteredData"
            :key="item._id"
            :class="{
              'bg-white hover:bg-brand-50': item.XOA == 0,
              'bg-brand-200': item.XOA == 1,
            }"
          >
            <td class="border-b px-4 py-2">{{ item.TENSACH }}</td>
            <td class="border-b px-4 py-2 w-[16%]">{{ item.TACGIA }}</td>
            <td class="border-b px-4 py-2 w-[16%]">
              {{ item.THELOAI?.TenTheLoai || "Chưa có thể loại" }}
            </td>
            <td class="border-b px-4 py-2 w-[16%]">
              {{ item.MANXB?.TENNXB || "Chưa có NXB" }}
            </td>
            <td class="border-b px-4 py-2 w-[10%] mx-auto text-center">
              {{ item.SOLUONG }}
            </td>
            <td class="border-b px-4 py-2 w-[10%] mx-auto text-center">
              {{ item.LUOTMUON }}
            </td>
            <td class="border-b px-4 py-2 w-[13%]">
              <i
                class="fa-solid fa-pencil p-2 ml-3 cursor-pointer"
                style="color: #ffd43b"
                @click="editBook(item._id)"
              ></i>
              <i
                v-if="item.XOA == 0"
                @click="
                  () => {
                    deleteBook = true;
                    bk = item._id;
                  }
                "
                class="cursor-pointer p-2 fa-solid fa-trash-can"
                style="color: #b12020"
              ></i>
              <span v-else>
                <i
                  v-if="item.XOA == 1"
                  @click="restoreBook(item._id)"
                  class="fa-solid fa-trash-arrow-up p-2 cursor-pointer"
                ></i
              ></span>
            </td>
          </tr>
          <tr v-if="filteredData.length === 0">
            <td colspan="7" class="text-center p-4">Không có kết quả</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <AddBook
    v-if="addBook"
    @close="
      () => {
        addBook = null;
        fetchData();
      }
    "
  />

  <UpdateBook
    v-if="showEditModal"
    :bookId="selectedBookId"
    @close="
      () => {
        showEditModal = false;
        fetchData();
      }
    "
  />

  <div
    class="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50"
    v-if="deleteBook"
  >
    <div
      class="w-[30vw] h-[20vh] bg-white border border-brand-200 rounded-lg flex flex-col justify-between items-center"
    >
      <h1 class="text-2xl text-center mt-5">Xác nhận Xóa ?</h1>
      <div class="flex w-full gap-2 mb-5">
        <button @click="onDelete" class="w-1/2 bg-blue-600 px-3 py-2 ml-4">
          Xác nhận
        </button>
        <button @click="deleteBook = false" class="w-1/2 bg-brand-200 mr-4">
          Hủy
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { onMounted } from "vue";
import axios from "axios";
import AddBook from "./AddBook.vue";
import UpdateBook from "./UpdateBook.vue";

const books = ref([]);
const loading = ref(true);
const error = ref(null);
const addBook = ref(null);

const fetchData = async () => {
  try {
    const res = await axios.get("http://localhost:3000/api/sachadmin");
    books.value = res.data;
  } catch (err) {
    error.value = "Không thể tải dữ liệu!";
  } finally {
    loading.value = false;
  }
};
onMounted(fetchData);

const query = ref("");
const filterStatus = ref("all");
const filteredData = computed(() => {
  let result = books.value;
  if (filterStatus.value === "active") {
    result = result.filter((item) => item.XOA === 0);
  } else if (filterStatus.value === "deleted") {
    result = result.filter((item) => item.XOA === 1);
  }
  if (query.value) {
    const q = query.value.toLowerCase();
    result = result.filter(
      (item) =>
        (item.TENSACH || "").toLowerCase().includes(q) ||
        (item.TACGIA || "").toLowerCase().includes(q),
    );
  }

  return result;
});

const showEditModal = ref(false);
const selectedBookId = ref(null);

// Hàm khi click vào icon chỉnh sửa
const editBook = (id) => {
  selectedBookId.value = id; // lưu _id sách
  showEditModal.value = true; // mở modal/component con
};

const bk = ref(null);
const deleteBook = ref(false);

const onDelete = async () => {
  try {
    // Map dữ liệu từ form sang backend
    const payload = {
      XOA: 1,
    };
    console.log(payload);
    await axios.put(`http://localhost:3000/api/xoasach/${bk.value}`, payload);
    alert("Xóa sách thành công");
    deleteBook.value = false;
    fetchData();
  } catch (err) {
    console.error(err);
    alert("Xóa thất bại");
  }
};

const restoreBook = async (id) => {
  try {
    const payload = {
      XOA: 0,
    };
    await axios.put(`http://localhost:3000/api/xoasach/${id}`, payload);
    alert("Thành công");
    fetchData();
  } catch (err) {
    alert("Thất bại");
  }
};
</script>
