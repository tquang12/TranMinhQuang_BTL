<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <div
      class="bg-white border border-brand-200 shadow-lg w-[45vw] h-[85vh] flex flex-col rounded-2xl p-10"
    >
      <h1 class="font-bold text-2xl mb-5">Thêm Sách mới</h1>
      <form @submit.prevent="onAddBook" class="space-y-2">
        <div class="">
          <label class="block text-sm font-medium mb-2 whitespace-nowrap"
            >Tên Sách</label
          >
          <input
            v-model="addBook.name"
            type="text"
            required
            class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
          />
        </div>

        <div class="flex">
          <div class="w-[100%]">
            <label class="block text-sm font-medium whitespace-nowrap mb-2"
              >Tác Giả</label
            >
            <input
              type="text"
              v-model="addBook.author"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>

          <div class="w-[100%] ml-4">
            <label class="block text-sm font-medium mb-2">Thể loại</label>
            <select
              v-model="addBook.type"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            >
              <option value="" disabled>Chọn Thể loại</option>
              <option
                v-for="theLoai in theLoaiUnique"
                :key="theLoai"
                :value="theLoai"
              >
                {{ theLoai }}
              </option>
            </select>
          </div>
        </div>

        <div class="flex justify-between">
          <div class="w-1/2">
            <label class="block text-sm font-medium mb-2">Số lượng</label>
            <input
              type="text"
              v-model="addBook.soLuong"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>

          <div class="w-1/2 ml-5">
            <label class="block text-sm font-medium mb-2">Đơn giá</label>
            <input
              type="text"
              v-model="addBook.price"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>

        <div class="flex justify-between">
          <div class="w-1/2">
            <label class="block text-sm font-medium mb-2">Năm xuất bản</label>
            <input
              v-model="addBook.namXuatBan"
              type="text"
              required
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
          <div class="w-1/2 ml-5">
            <label class="block text-sm font-medium mb-2">Nhà xuất bản</label>
            <select
              v-model="addBook.nxb"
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
            v-model="addBook.cover"
            type="username"
            required
            class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
          />
        </div>

        <div class="">
          <button
            @click.self="$emit('close')"
            type="cancel"
            class="w-full py-2 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700 transition"
          >
            Hủy
          </button>
        </div>

        <button
          type="submit"
          class="w-full py-2 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700 transition"
        >
          Thêm
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import axios from "axios";
import { reactive } from "vue";

const addBook = reactive({
  name: "",
  price: "",
  cover: "",
  soLuong: "",
  namXuatBan: "",
  nxb: "",
  author: "",
  type: "",
});

const emit = defineEmits(["close"]);

const onAddBook = async () => {
  const book = {
    TENSACH: addBook.name,
    TACGIA: addBook.author,
    SOLUONG: addBook.soLuong,
    TENNXB: addBook.nxb,
    NAMXUATBAN: addBook.namXuatBan,
    COVER: addBook.cover,
    DONGIA: addBook.price,
    TheLoai: addBook.type,
  };
  console.log(book);
  try {
    const res = await axios.post("http://localhost:3000/api/addBook", book);
    console.log(res.data);
    alert("Thêm thành công!");
    emit("close");
  } catch (error) {
    alert(error.response.data.message);
  }
};

//chon nxb

const nxbs = ref([]);
const theLoais = ref([]);
const nxbsUnique = ref([]);
const theLoaiUnique = ref([]);

onMounted(async () => {
  try {
    const res = await axios.get("http://localhost:3000/api/nxb");
    nxbs.value = res.data; // danh sách NXB

    const res1 = await axios.get("http://localhost:3000/api/theloai");
    theLoais.value = res1.data;

    theLoaiUnique.value = [
      ...new Set(theLoais.value.map((theLoai) => theLoai.TenTheLoai)),
    ];

    nxbsUnique.value = [...new Set(nxbs.value.map((nxb) => nxb.TENNXB))];
  } catch (err) {
    console.error(err);
  }
});
</script>
