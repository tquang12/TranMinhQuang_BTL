<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <div class="bg-white border border-brand-200 shadow-lg w-[45vw] h-[85vh] flex flex-col rounded-2xl p-10">
      <h1 class="font-bold text-2xl mb-5">Chỉnh sửa thông tin Sách</h1>
      <form @submit.prevent="saveChanges" class="space-y-2">
        <div class="">
          <label class="block text-sm font-medium mb-2 whitespace-nowrap"
            >Tên Sách</label
          >
          <input
            v-model="updateBook.name"
            type="text"
            required
            class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
          />
        </div>

        <div class=" flex">
          <div class="w-[100%]">
            <label class="block text-sm font-medium whitespace-nowrap mb-2"
              >Tác Giả</label
            >
            <input
              type="text"
              v-model="updateBook.author"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>

          <div class="w-[100%] ml-4">
            <label class="block text-sm font-medium whitespace-nowrap mb-2"
              >Thể loại</label
            >
            <input
              type="text"
              v-model="updateBook.type"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>

        <div class="flex justify-between">
          <div class="w-1/2">
            <label class="block text-sm font-medium mb-2">Số lượng</label>
            <input
              type="text"
              v-model="updateBook.soLuong"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>

          <div class="w-1/2 ml-5">
            <label class="block text-sm font-medium mb-2">Đơn giá</label>
            <input
              type="text"
              v-model="updateBook.price"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>

        <div class="flex justify-between">
          <div class="w-1/2">
            <label class="block text-sm font-medium mb-2">Năm xuất bản</label>
            <input
              v-model="updateBook.namXuatBan"
              type="text"
              required
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
          <div class="w-1/2 ml-5">
            <label class="block text-sm font-medium mb-2">Nhà xuất bản</label>
            <select
              v-model="updateBook.nxb"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            >
              <option value="" disabled>Chọn NXB</option>
              <option v-for="nxb in nxbsUnique" :key="nxb" :value="nxb">
                {{ nxb }}
              </option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium mb-2">Link hình ảnh</label>
          <input
            v-model="updateBook.cover"
            type="username"
            required
            class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
          />
        </div>

        <div class="">
          <button
            @click.self="$emit('close')"
            type="button"
            class="w-full py-2 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700 transition"
          >
            Hủy
          </button>
        </div>

        <button
          type="submit"
          class="w-full py-2 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700 transition"
        >
          Cập nhật
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { defineProps, onMounted,ref, watch, reactive } from "vue";
import axios from "axios";

const props = defineProps({
  bookId: String,
});

const bookData = ref({});
const updateBook = reactive({
  name: "",
  price: "",
  cover: "",
  soLuong: "",
  namXuatBan: "",
  nxb: "",
  author: "",
  type: ""
});

const MaNxb = ref("");
const nxbs = ref([]);
const nxbsUnique = ref([]);

const getNxbName = (id) => {
  const nxb = nxbs.value.find((item) => item._id.toString().trim() == id);
  return nxb ? nxb.TENNXB : "Không tìm thấy";
};

onMounted(async () => {
  try {
    const res = await axios.get("http://localhost:3000/api/nxbadmin");
    nxbs.value = res.data; // danh sách NXB
    MaNxb.value = getNxbName(bookData.value.MANXB);

    nxbsUnique.value = [...new Set(nxbs.value.map((nxb) => nxb.TENNXB))];
  } catch (err) {
    console.error(err);
  }
});

// Khi bookId thay đổi, load dữ liệu sách
watch(
  [() => props.bookId, () => nxbs.value],
  async ([id, nxbs]) => {
    if (id && nxbs.length != 0) {
      console.log(id);
      const res = await axios.get(`http://localhost:3000/api/book/${id}`);
      bookData.value = res.data;

      updateBook.name = bookData.value.TENSACH;
      updateBook.price = bookData.value.DONGIA;
      updateBook.cover = bookData.value.COVER;
      updateBook.soLuong = bookData.value.SOLUONG;
      updateBook.namXuatBan = bookData.value.NAMXUATBAN;
      updateBook.nxb = bookData.value.MANXB.TENNXB;
      updateBook.author = bookData.value.TACGIA;
      updateBook.type = bookData.value.THELOAI || "";
    }
  },
  { immediate: true }
);

// const updateBook = reactive({
//   name: bookData.value.TENSACH,
//   price: bookData.value.DONGIA,
//   cover: bookData.value.COVER,
//   soLuong: bookData.value.SOLUONG,
//   namXuatBan: bookData.value.NAMXUATBAN,
//   nxb: bookData.value.MANXB,
//   author: bookData.value.TACGIA,
// });
const emit = defineEmits(["close"]);

const saveChanges = async () => {
  try {
    // Map dữ liệu từ form sang backend
    const payload = {
      TENSACH: updateBook.name,
      DONGIA: updateBook.price,
      COVER: updateBook.cover,
      SOLUONG: updateBook.soLuong,
      NAMXUATBAN: updateBook.namXuatBan,
      MANXB:
        nxbs.value.find((nxb) => nxb.TENNXB == updateBook.nxb)?._id || null,
      TACGIA: updateBook.author,
      THELOAI: updateBook.type
    };
    console.log(payload);
    await axios.put(`http://localhost:3000/api/sach/${props.bookId}`, payload);
    alert("Cập nhật thành công");
    emit("close");
  } catch (err) {
    console.error(err);
    alert("Cập nhật thất bại");
  }
};
</script>
