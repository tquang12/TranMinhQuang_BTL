<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <div class="bg-white border border-brand-200 shadow-lg w-[45vw] h-[65vh] flex flex-col rounded-2xl p-10">
      <h1 class="font-bold text-2xl mb-5">Thêm Nhân viên mới</h1>
      <form @submit.prevent="onAddStaff" class="space-y-2">
        <div class="">
          <label class="block text-sm font-medium mb-2 whitespace-nowrap"
            >Họ và Tên</label
          >
          <input
            v-model="addBook.hoten"
            type="text"
            required
            class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
          />
        </div>

        <div class="flex">
          <div class="w-[100%]">
            <label class="block text-sm font-medium whitespace-nowrap mb-2"
              >Địa chỉ</label
            >
            <input
              type="text"
              v-model="addBook.diachi"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>

          <div class="w-[100%] ml-5">
            <label class="block text-sm font-medium whitespace-nowrap mb-2"
              >Điện thoại</label
            >
            <input
              type="text"
              v-model="addBook.dienthoai"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>

        <div class="flex justify-between">
          <div class="w-1/2">
            <label class="block text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              v-model="addBook.username"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>

          <div class="w-1/2 ml-5">
            <label class="block text-sm font-medium mb-2">Mật Khẩu</label>
            <input
              type="text"
              v-model="addBook.matkhau"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>
        <button
          type="submit"
          class="w-full py-2 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700 transition"
        >
          Thêm
        </button>
        <div class="">
          <button
            @click.self="$emit('close')"
            type="cancel"
            class="w-full py-2 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700 transition"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import axios from "axios";
import { reactive } from "vue";

const addBook = reactive({
  hoten: "",
  diachi: "",
  dienthoai: "",
  username: "",
  matkhau: ""
});

const emit = defineEmits(["close"]);

const onAddStaff = async () => {
  const staff = {
    HoTen: addBook.hoten,
    DiaChi: addBook.diachi,
    DienThoai: addBook.dienthoai,
    Username: addBook.username,
    MatKhau: addBook.matkhau
  };
  try {
    const res = await axios.post("http://localhost:3000/api/addStaff", staff);
    console.log(res.data);
    alert("Thêm thành công!");
    emit("close");
  } catch (error) {
    alert(error.response.data.message);
  }
};
</script>
