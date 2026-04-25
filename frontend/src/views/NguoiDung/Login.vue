<template>
  <div class="min-h-screen flex justify-center items-center bg-gradient-to-br from-brand-50 via-white to-brand-100">
    <div class="flex bg-white h-[80vh] w-[80vw] rounded-2xl border border-brand-200 shadow-xl overflow-hidden">
      <!-- Left: Login -->
      <div
        class="w-1/2 flex items-center justify-center bg-white p-8 text-brand-900"
      >
        <div class="w-[420px]">
          <h2 class="text-3xl font-extrabold mb-2 text-center text-brand-900">
            Đăng nhập
          </h2>

          <form @submit.prevent="onLogin" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1">Username</label>
              <input
                v-model="login.username"
                type="username"
                required
                class="w-full px-4 py-2 border border-brand-200 rounded-lg bg-brand-50/50 focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Mật khẩu</label>
              <input
                v-model="login.password"
                type="password"
                required
                class="w-full px-4 py-2 border border-brand-200 rounded-lg bg-brand-50/50 focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>

            

            <button
              type="submit"
              class="w-full py-2 rounded-lg bg-brand-800 text-white font-semibold hover:bg-green-500 transition"
            >
              Đăng nhập
            </button>
          </form>

          <p class="text-sm text-center mt-6 text-brand-900">
            Bạn chưa có tài khoản?
            <span
              @click="moveLeft"
              class="text-red-600 hover:underline cursor-pointer"
              >Đăng kí ngay!</span
            >
          </p>
          <div class="flex items-center justify-center mt-10">
              <button type="button" class="text-sm hover:underline text-red-400">
                Đến trực tiếp thư viện khi quên tài khoản hoặc xem và chỉnh sửa thông tin
              </button>
            </div>
        </div>
      </div>

      <!-- Right: Register -->
      <div
        class="w-1/2 flex items-center justify-center bg-white p-8 relative text-brand-900"
      >
        <div class="w-[420px]">
          <h2 class="text-3xl font-extrabold mb-5 text-center text-brand-900">
            Đăng ký
          </h2>

          <form @submit.prevent="onRegister" class="space-y-2">
            <div class="flex items-center justify-between">
              <label class="block text-sm font-medium mb-1 whitespace-nowrap"
                >Họ :</label
              >
              <input
                v-model="register.firstName"
                type="text"
                required
                class="w-1/2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 mx-2"
              />
              <label class="block text-sm font-medium mb-1 whitespace-nowrap"
                >Tên :</label
              >
              <input
                v-model="register.lastName"
                type="text"
                required
                class="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 ml-2"
              />
            </div>

            <div class="flex items-center justify-between">
              <label class="block text-sm font-medium">Ngày sinh :</label>
              <input
                type="date"
                v-model="register.dob"
                class="border p-2 rounded flex-1 focus:outline-none focus:ring-2 focus:ring-brand-400 ml-2"
              />
            </div>

            <div class="flex items-center">
              <label class="block whitespace-nowrap text-sm font-medium"
                >Giới tính :</label
              >
              <select
                v-model="register.gender"
                class="border p-2 rounded w-5/12 mx-2"
              >
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
              </select>

              <label class="block text-sm font-medium mb-1 whitespace-nowrap"
                >Điện thoại :</label
              >
              <input
                v-model="register.phone"
                type="text"
                required
                class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 ml-2"
              />
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Địa chỉ</label>
              <input
                v-model="register.address"
                type="text"
                required
                class="w-full px-4 py-2 border border-brand-200 rounded-lg bg-brand-50/50 focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Username</label>
              <input
                v-model="register.username"
                type="username"
                required
                class="w-full px-4 py-2 border border-brand-200 rounded-lg bg-brand-50/50 focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Mật khẩu</label>
              <input
                v-model="register.password"
                type="password"
                minlength="6"
                required
                class="w-full px-4 py-2 border border-brand-200 rounded-lg bg-brand-50/50 focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>

            <button
              type="submit"
              class="w-full py-2 rounded-lg bg-brand-800 text-white font-semibold hover:bg-green-500 transition"
            >
              Đăng Ký
            </button>
          </form>
          <p class="text-sm text-center mt-4 text-brand-900">
            Bạn đã có tài khoản?
            <span
              @click="moveRight"
              class="text-red-600 hover:underline cursor-pointer"
              >Đăng nhập ngay!</span
            >
          </p>
        </div>
      </div>

      <div class="">
        <img
          src="../../../public/images/slide-login-register.jpg"
          alt=""
          class="w-[40%] absolute bg-center bg-cover h-[80vh] transition-transform"
          :style="{ transform: `translateX(${translateX}%)` }"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
// =============================================config====================================================
import { reactive } from "vue";
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();
import { useAuthStore } from "../../stores/auth";
const auth = useAuthStore();
//======================================== xu li dang nhap ==============================================

const login = reactive({ username: "", password: "" });

const onLogin = async () => {
  const userData = {
    Username: login.username,
    MatKhau: login.password,
  };
  console.log(auth.role)
  console.log(userData)

  try {
    const res = await axios.post("http://localhost:3000/api/login", userData);
    console.log(res.data);
    alert("Đăng nhap thành công!");

    auth.login({
      user: {
        name: res.data.user.HoTen,
        id : res.data.user.id
      } ,
      role: res.data.user.role
    });
    // localStorage.setItem("token", res.data.token);
    // localStorage.setItem("role", res.data.role);

    if (res.data.user.role == 2 || res.data.user.role ==3) router.push("/admin");
    else router.push("/");
  } catch (error) {
    alert(error.response.data.message)
  }
};

// ============================== xu li dang ky ==================================================

const register = reactive({
  firstName: "",
  lastName: "",
  gender: "",
  phone: "",
  dob: "",
  username: "",
  password: "",
  address: "",
});

const onRegister = async () => {
  const userData = {
    Ho: register.firstName,
    Ten: register.lastName,
    NgaySinh: register.dob,
    Phai: register.gender,
    DiaChi: register.address,
    DienThoai: register.phone,
    Username: register.username,
    MatKhau: register.password,
  };
  console.log(userData);

  try {
    const res = await axios.post(
      "http://localhost:3000/api/register",
      userData
    );
    console.log(res.data);
    alert("Đăng ký thành công!");
    location.reload();// chuyen sang đăng nhập
  } catch (error) {
    alert(error.response.data.message);
  }
};

//============================================ xu li animation login ======================================

const translateX = ref(-100); // ban đầu nằm ngoài màn hình bên phải (50%)
const imgRef = ref(null);

function moveRight() {
  translateX.value = -100; // trượt vào vị trí chính
}

function moveLeft() {
  translateX.value = -200; // trượt ra ngoài sang phải
}
</script>

<!-- ===========================css========================================================== -->

