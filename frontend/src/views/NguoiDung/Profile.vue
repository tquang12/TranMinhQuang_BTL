<template>
  <div class="min-h-screen bg-brand-100 flex items-center justify-center z-50">
    <div class="bg-brand-50 w-full min-h-screen flex flex-col p-10 relative">
      <RouterLink to="/" class="absolute left-5 top-5 bg-white border border-brand-200 shadow-sm"
        ><i class="fa-solid fa-house p-3"></i
      ></RouterLink>

      <h1 class="font-bold text-3xl mb-5 text-center text-brand-900">
        Thông tin Người dùng
      </h1>
      <form class="space-y-2">
        <div class="flex">
          <div class="w-[100%]">
            <label
              class="block text-sm font-medium whitespace-nowrap mb-2 text-brand-900"
              >Họ</label
            >
            <input
              readonly
              type="text"
              v-model="updateUser.ho"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>

          <div class="w-[100%] ml-4">
            <label
              class="block text-sm font-medium whitespace-nowrap mb-2 text-brand-900"
              >Tên</label
            >
            <input
              readonly
              type="text"
              v-model="updateUser.ten"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>

        <div class="flex justify-between">
          <div class="w-1/2">
            <label class="block text-sm font-medium mb-2 text-brand-900"
              >Ngày sinh</label
            >
            <input
              readonly
              type="date"
              v-model="updateUser.NgaySinh"
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>

          <div class="w-1/2 ml-5">
            <label class="block text-sm font-medium mb-2 text-brand-900"
              >Giới tính</label
            >
            <input
              readonly
              v-model="updateUser.Phai"
              type="text"
              required
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>

        <div class="flex justify-between">
          <div class="w-1/2">
            <label class="block text-sm font-medium mb-2 text-brand-900"
              >Địa chỉ</label
            >
            <input
              readonly
              v-model="updateUser.DiaChi"
              type="text"
              required
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
          <div class="w-1/2 ml-5">
            <label class="block text-sm font-medium mb-2 text-brand-900"
              >Điện thoại</label
            >
            <input
              readonly
              v-model="updateUser.DienThoai"
              type="text"
              required
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>

        <div class="flex justify-between mb-5">
          <div class="w-1/2">
            <label class="block text-sm font-medium mb-2 text-brand-900"
              >Username</label
            >
            <input
              readonly
              v-model="updateUser.Username"
              type="text"
              required
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
          <div class="w-1/2 ml-5">
            <label class="block text-sm font-medium mb-2 text-brand-900"
              >Đơn mượn</label
            >
            <input
              readonly
              v-model="updateUser.don"
              type="text"
              required
              class="w-full bg-brand-50 px-4 py-2 border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>
      </form>
      <p class="font-bold text-xl text-brand-900 text-center mt-20">
        Vui lòng liên hệ thư viện khi muốn chỉnh sửa thông tin
      </p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch, reactive } from "vue";
import axios from "axios";
import { useAuthStore } from "../../stores/auth.js";
const auth = useAuthStore();

const userData = ref({});
const updateUser = reactive({
  ho: "",
  ten: "",
  NgaySinh: "",
  Phai: "",
  DiaChi: "",
  DienThoai: "",
  Username: "",
  MatKhau: "",
  don: "",
});

onMounted(async () => {
  try {
  } catch (err) {
    console.error(err);
  }
});

// Khi bookId thay đổi, load dữ liệu sách
watch(
  [() => auth.user.id],
  async ([id]) => {
    if (id) {
      const res = await axios.get(`http://localhost:3000/api/user/${id}`);
      userData.value = res.data;

      updateUser.ho = userData.value.Ho;
      updateUser.ten = userData.value.Ten;
      updateUser.DiaChi = userData.value.DiaChi;
      updateUser.DienThoai = userData.value.DienThoai;
      updateUser.Username = userData.value.Username;
      updateUser.MatKhau = userData.value.MatKhau;
      updateUser.Phai = userData.value.Phai;
      updateUser.don = userData.value.SachChuaTra;
      const d = new Date(userData.value.NgaySinh);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, "0"); // Tháng trong JS bắt đầu từ 0
      const dd = String(d.getDate()).padStart(2, "0");

      // Định dạng bắt buộc cho input type="date": YYYY-MM-DD
      updateUser.NgaySinh = `${yyyy}-${mm}-${dd}`;
    }
  },
  { immediate: true }
);
</script>
