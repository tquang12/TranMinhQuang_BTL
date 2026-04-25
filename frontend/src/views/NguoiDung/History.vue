<template>
  <div class="overflow-y-auto w-[100%] bg-brand-50 min-h-screen relative">

    <RouterLink to='/' class="absolute left-5 top-5 bg-white border border-brand-200 shadow-sm"><i class="fa-solid fa-house p-3"></i></RouterLink>

    <h1 class="flex justify-center text-3xl font-bold my-10 text-brand-900">
      Lịch Sử Đơn Mượn
    </h1>
    <table class="mx-5 my-5 w-[95%] shadow-2xl">
      <thead class="bg-brand-800 text-white">
        <tr>
          <th class="px-4 py-2 text-left rounded-tl-2xl">Tên Sách</th>
          <th class="px-4 py-2 text-left">Ngày Đăng ký</th>
          <th class="px-4 py-2 text-left">Ngày Trả</th>
          <th class="px-4 py-2 text-center">Trạng Thái</th>
          <th class="px-4 py-2 text-left rounded-tr-2xl"></th>
        </tr>
      </thead>
      <tbody class="bg-white">
        <tr
          v-for="item in filteredData"
          :key="item._id"
          class="hover:bg-brand-100"
        >
          <td class="border-b px-4 py-2">{{ item.MaSach.TENSACH }}</td>
          <td class="border-b px-4 py-2 w-[20%]">
            {{ new Date(item.NgayMuon).toLocaleDateString("vi-VN") }}
          </td>
          <td class="border-b px-4 py-2 w-[20%] mx-auto">
            {{ new Date(item.NgayTra).toLocaleDateString("vi-VN") }}
          </td>
          <td
            v-if="item.TrangThai == 0"
            class="border-b px-4 py-2 w-[10%] text-center bg-yellow-500 font-bold text-sm"
          >
            Chờ duyệt
          </td>
          <td
            v-else-if="item.TrangThai == 1"
            class="border-b px-4 py-2 w-[10%] text-center bg-green-300 font-bold text-sm"
          >
            Chưa đến nhận sách
          </td>
          <td
            v-else-if="item.TrangThai == 2"
            class="border-b px-4 py-2 w-[10%] text-center bg-green-500 font-bold text-sm"
          >
            Đang Mượn
          </td>
          <td
            v-else-if="item.TrangThai == 4"
            class="border-b px-4 py-2 w-[10%] text-center bg-blue-600 font-bold text-sm"
          >
            Hoàn thành
          </td>

          <td
            v-else-if="item.TrangThai == 3"
            class="border-b px-4 py-2 w-[10%] text-center bg-red-600 font-bold text-sm"
          >
            Đã từ chối
          </td>
          <td class="border-b px-4 py-2 w-[3%] text-center ">
            <i
              v-if="item.TrangThai == 0 || item.TrangThai == 1"
              class="fa-solid fa-trash-can p-2 cursor-pointer"
              @click="huyDon(item._id)"
            ></i>

            <i class="fa-solid fa-eye p-2 cursor-pointer"
            v-if="item.TrangThai == 3"
            @click="thongBaoLiDo(item.message)"
            ></i>
          </td>

        </tr>
        <tr v-if="filteredData.length === 0">
          <td colspan="4" class="text-center p-4">Không có Đơn mượn!</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
const muons = ref([]);
const loading = ref(true);
const error = ref(null);
import { useAuthStore } from "../../stores/auth";
import { ref, onMounted, computed } from "vue";
import axios from "axios";
import { RouterLink } from "vue-router";

const auth = useAuthStore();


const fetchData = async () => {
  try {
    const res = await axios.get(
      `http://localhost:3000/api/muon/${auth.user.id}`
    );
    muons.value = res.data;
    console.log(res.data);
  } catch (err) {
    error.value = "Không thể tải dữ liệu!";
    console.log("khong the tai du lieu");
  } finally {
    loading.value = false;
  }
}
onMounted(fetchData);

const query = ref("");

const filteredData = computed(() => {
  if (!query.value) return muons.value;
  return muons.value.filter(
    (item) =>
      item.TENSACH.toLowerCase().includes(query.value.toLowerCase()) ||
      item.TACGIA.toLowerCase().includes(query.value.toLowerCase())
  );
});
 const huyDon = async (id) =>{
  try {
    console.log(id)
    const res = await axios.delete(
      `http://localhost:3000/api/xoadon/${id}`
    );
    alert(res.data.message)
    fetchData();
  } catch (err) {
    alert("loi xoa don");
    console.log(err.response.data.message)
  }
 }
const thongBaoLiDo = (message) => {
  alert(`Lí do từ chối : ${message}`);
}
</script>
