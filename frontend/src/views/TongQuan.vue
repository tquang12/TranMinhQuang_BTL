<template>
  <div class="w-full min-h-screen bg-brand-50 pr-5">
    <h1 class="text-3xl font-extrabold text-center text-brand-900 py-10">
      Dashboard Quản trị Thư viện
    </h1>

    <div class="ml-5 mr-5 space-y-6">
      <div class="grid gap-4 xl:grid-cols-3">
        <div class="bg-white rounded-3xl border border-brand-200 shadow-sm p-6">
          <p class="text-sm uppercase tracking-[0.2em] text-brand-500 mb-4">
            Thông tin Sách
          </p>
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl bg-brand-900/95 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Số đầu sách</p>
              <p class="mt-4 text-3xl font-bold">{{ books.length }}</p>
            </div>
            <div class="rounded-2xl bg-brand-900/95 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Tổng số bản</p>
              <p class="mt-4 text-3xl font-bold">{{ tongSach }}</p>
            </div>
            <div class="rounded-2xl bg-red-600 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Sách hết</p>
              <p class="mt-4 text-3xl font-bold">{{ sachDaHet }}</p>
            </div>
            <div class="rounded-2xl bg-brand-600 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">NXB hoạt động</p>
              <p class="mt-4 text-3xl font-bold">{{ nxbCon }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-3xl border border-brand-200 shadow-sm p-6">
          <p class="text-sm uppercase tracking-[0.2em] text-brand-500 mb-4">
            Quản lý Mượn Sách
          </p>
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl bg-brand-800 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Chờ duyệt</p>
              <p class="mt-4 text-3xl font-bold">{{ choDuyet }}</p>
            </div>
            <div class="rounded-2xl bg-brand-600 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Đang mượn</p>
              <p class="mt-4 text-3xl font-bold">{{ dangMuon }}</p>
            </div>
            <div class="rounded-2xl bg-emerald-600 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Hoàn thành</p>
              <p class="mt-4 text-3xl font-bold">{{ hoanThanh }}</p>
            </div>
            <div class="rounded-2xl bg-orange-600 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Tình trạng mượn</p>
              <p class="mt-4 text-3xl font-bold">{{ totalLoanRequests }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-3xl border border-brand-200 shadow-sm p-6">
          <p class="text-sm uppercase tracking-[0.2em] text-brand-500 mb-4">
            Thống kê khác
          </p>
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl bg-brand-900/95 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Thể loại</p>
              <p class="mt-4 text-3xl font-bold">{{ theLoais.length }}</p>
            </div>
            <div class="rounded-2xl bg-brand-600 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Người dùng</p>
              <p class="mt-4 text-3xl font-bold">{{ users.length }}</p>
            </div>
            <div class="rounded-2xl bg-brand-600/90 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Nhân viên</p>
              <p class="mt-4 text-3xl font-bold">{{ staffs.length - 1 }}</p>
            </div>
            <div class="rounded-2xl bg-slate-800 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Người dùng khóa</p>
              <p class="mt-4 text-3xl font-bold">{{ khoaUser }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid gap-6 xl:grid-cols-2">
        <section
          class="bg-white rounded-3xl border border-brand-200 shadow-sm p-6"
        >
          <div class="flex items-center justify-between mb-6">
            <div>
              <h2 class="text-xl font-bold text-brand-950">Sách nổi bật</h2>
              <p class="text-sm text-brand-500">
                Top 5 cuốn sách có lượt mượn nhiều nhất
              </p>
            </div>
          </div>

          <div class="overflow-hidden rounded-3xl border border-brand-100">
            <table class="min-w-full text-left text-sm text-brand-900">
              <thead class="bg-brand-50 text-brand-700">
                <tr>
                  <th class="px-4 py-3">Tên sách</th>
                  <th class="px-4 py-3">NXB</th>
                  <th class="px-4 py-3">Lượt mượn</th>
                  <th class="px-4 py-3">Tình trạng</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="book in topBooks"
                  :key="book._id"
                  class="border-t border-brand-100 hover:bg-brand-50 transition"
                >
                  <td class="px-4 py-4 font-medium">{{ book.TENSACH }}</td>
                  <td class="px-4 py-4">{{ book.MANXB?.TENNXB || "N/A" }}</td>
                  <td class="px-4 py-4">{{ book.LUOTMUON || 0 }}</td>
                  <td class="px-4 py-4">
                    <span
                      class="inline-flex rounded-full px-3 py-1 text-xs font-semibold bg-brand-100 text-brand-900"
                    >
                      {{ book.SOLUONG > 0 ? "Còn sách" : "Hết sách" }}
                    </span>
                  </td>
                </tr>
                <tr v-if="topBooks.length === 0">
                  <td colspan="4" class="px-4 py-6 text-center text-brand-500">
                    Chưa có dữ liệu sách.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section
          class="bg-white rounded-3xl border border-brand-200 shadow-sm p-6"
        >
          <div class="flex items-center justify-between mb-6">
            <div>
              <h2 class="text-xl font-bold text-brand-950">Đơn mượn gần đây</h2>
              <p class="text-sm text-brand-500">
                Xem nhanh các đơn mượn mới nhất và trạng thái xử lý
              </p>
            </div>
          </div>

          <div class="grid gap-4 sm:grid-cols-2 mb-6">
            <div class="rounded-2xl bg-brand-800 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Chờ duyệt</p>
              <p class="mt-4 text-3xl font-bold">{{ choDuyet }}</p>
            </div>
            <div class="rounded-2xl bg-brand-600 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Đang mượn</p>
              <p class="mt-4 text-3xl font-bold">{{ dangMuon }}</p>
            </div>
            <div class="rounded-2xl bg-emerald-600 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Hoàn thành</p>
              <p class="mt-4 text-3xl font-bold">{{ hoanThanh }}</p>
            </div>
            <div class="rounded-2xl bg-orange-600 text-white p-5 shadow-lg">
              <p class="text-sm uppercase">Tổng đơn</p>
              <p class="mt-4 text-3xl font-bold">{{ totalLoanRequests }}</p>
            </div>
          </div>

          <div class="overflow-hidden rounded-3xl border border-brand-100">
            <table class="min-w-full text-left text-sm text-brand-900">
              <thead class="bg-brand-50 text-brand-700">
                <tr>
                  <th class="px-4 py-3">Mã đơn</th>
                  <th class="px-4 py-3">Ngày mượn</th>
                  <th class="px-4 py-3">Ngày trả</th>
                  <th class="px-4 py-3">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="loan in recentLoans"
                  :key="loan._id"
                  class="border-t border-brand-100 hover:bg-brand-50 transition"
                >
                  <td class="px-4 py-4 font-medium">{{ loan._id }}</td>
                  <td class="px-4 py-4">{{ formatDate(loan.NgayMuon) }}</td>
                  <td class="px-4 py-4">{{ formatDate(loan.NgayTra) }}</td>
                  <td class="px-4 py-4">
                    <span
                      :class="[
                        'inline-flex rounded-full px-3 py-1 text-xs font-semibold',
                        statusClass(loan.TrangThai),
                      ]"
                    >
                      {{ statusText(loan.TrangThai) }}
                    </span>
                  </td>
                </tr>
                <tr v-if="recentLoans.length === 0">
                  <td colspan="4" class="px-4 py-6 text-center text-brand-500">
                    Chưa có đơn mượn.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from "axios";
import { onMounted, ref, computed } from "vue";

const books = ref([]);
const nxbs = ref([]);
const theLoais = ref([]);
const muons = ref([]);
const users = ref([]);
const staffs = ref([]);
const error = ref(null);

const fetchData = async () => {
  try {
    const book = await axios.get("http://localhost:3000/api/sach");
    books.value = book.data;

    const nxb = await axios.get("http://localhost:3000/api/nxbadmin");
    nxbs.value = nxb.data;
    const theLoai = await axios.get("http://localhost:3000/api/theloaiadmin");
    theLoais.value = theLoai.data;
    const user = await axios.get("http://localhost:3000/api/user");
    users.value = user.data;
    const staff = await axios.get("http://localhost:3000/api/staff");
    staffs.value = staff.data;
    const muon = await axios.get("http://localhost:3000/api/muon");
    muons.value = muon.data;
  } catch (err) {
    error.value = "Không thể tải dữ liệu!";
  }
};
onMounted(fetchData);

const tongSach = computed(() => {
  if (!books.value || books.value.length === 0) {
    return 0;
  }
  return books.value.reduce((sum, item) => sum + item.SOLUONG, 0);
});

const sachDaHet = computed(() => {
  if (!books.value || books.value.length === 0) {
    return 0;
  }
  return books.value.filter((item) => item.SOLUONG == 0).length;
});

const nxbCon = computed(() => {
  if (!nxbs.value || nxbs.value.length === 0) {
    return 0;
  }
  return nxbs.value.filter((item) => item.XOA == 0).length;
});

const loaiCon = computed(() => {
  if (!theLoais.value || theLoais.value.length === 0) {
    return 0;
  }
  return theLoais.value.filter((item) => item.XOA == 0).length;
});

const khoaUser = computed(() => {
  if (!users.value || users.value.length === 0) {
    return 0;
  }
  return users.value.filter((item) => item.XOA == 1).length;
});

const choDuyet = computed(() => {
  if (!muons.value || muons.value.length === 0) {
    return 0;
  }
  return muons.value.filter((item) => item.TrangThai == 0).length;
});

const dangMuon = computed(() => {
  if (!muons.value || muons.value.length === 0) {
    return 0;
  }
  return muons.value.filter(
    (item) => item.TrangThai == 1 || item.TrangThai == 2,
  ).length;
});

const hoanThanh = computed(() => {
  if (!muons.value || muons.value.length === 0) {
    return 0;
  }
  return muons.value.filter((item) => item.TrangThai == 4).length;
});

const totalLoanRequests = computed(() => {
  return muons.value.length;
});

const topBooks = computed(() => {
  return [...books.value]
    .sort((a, b) => (b.LUOTMUON || 0) - (a.LUOTMUON || 0))
    .slice(0, 5);
});

const recentLoans = computed(() => {
  return [...muons.value]
    .sort((a, b) => new Date(b.NgayMuon || 0) - new Date(a.NgayMuon || 0))
    .slice(0, 6);
});

const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("vi-VN");
};

const statusText = (status) => {
  switch (status) {
    case 0:
      return "Chờ duyệt";
    case 1:
      return "Đã duyệt";
    case 2:
      return "Đang mượn";
    case 3:
      return "Từ chối";
    case 4:
      return "Hoàn thành";
    default:
      return "Không xác định";
  }
};

const statusClass = (status) => {
  switch (status) {
    case 0:
      return "bg-yellow-100 text-yellow-800";
    case 1:
      return "bg-blue-100 text-blue-800";
    case 2:
      return "bg-brand-100 text-brand-800";
    case 3:
      return "bg-red-100 text-red-800";
    case 4:
      return "bg-emerald-100 text-emerald-800";
    default:
      return "bg-slate-100 text-slate-800";
  }
};
</script>
