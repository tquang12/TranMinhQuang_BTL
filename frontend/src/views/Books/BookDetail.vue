<template>
  <div
    class="fixed inset-0 bg-brand-950/40 backdrop-blur-sm flex items-center justify-center z-50"
    @click.self="$emit('close')"
  >
    <div
      class="bg-white border border-brand-200 shadow-xl rounded-xl overflow-hidden w-[65vw] h-[60vh] flex"
    >
      <div class="w-[35%] h-[100%]">
        <img
          :src="book.COVER || '/placeholder.jpg'"
          alt=""
          class="h-[100%] w-[100%] p-7"
        />
      </div>

      <div class="flex flex-col p-7 relative">
        <h1 class="text-3xl font-extrabold">{{ book.TENSACH }}</h1>

        <div class="flex">
          <div class="mt-7 w-[20vw]">
            <p class="text-brand-700/85">
              Mã sách :
              <span class="text-brand-950">{{ book._id || "-" }}</span>
            </p>
            <p class="text-brand-700/85">
              Tác giả :
              <span class="text-brand-950">{{ book.TACGIA || "Chưa rõ" }}</span>
            </p>
            <p class="text-brand-700/85">
              Nhà Xuất Bản :
              <span class="text-brand-950">{{
                book.MANXB?.TENNXB || "—"
              }}</span>
            </p>
            <p class="text-brand-700/85">
              Năm Xuất Bản :
              <span class="text-brand-950"> {{ book.NAMXUATBAN || "—" }}</span>
            </p>
            <p class="text-brand-700/85">
              Địa Chỉ :
              <span class="text-brand-950">
                {{ book.MANXB?.DIACHI || "—" }}</span
              >
            </p>
            <p class="mt-3 text-2xl text-brand-800 font-semibold">
              <span>{{ book.DONGIA }}₫</span>
            </p>

            <p class="text-brand-700/85 bottom-40 absolute">
              Số quyển còn lại :
              <span class="text-red-800"> {{ book.SOLUONG }}</span>
            </p>
          </div>

          <!-- form mượn sách -->
          <div class="w-[20vw] mt-7">
            <div class="flex">
              <span class="text-brand-800">Đăng Ký Mượn: </span>
              <input
                v-model="borrow.start"
                id="borrow-date"
                type="text"
                readonly
                class="text-red-700 bg-inherit"
              />
            </div>

            <div class="mt-7">
              <label for="return-date" class="text-brand-900"
                >Chọn Ngày Trả Dự Kiến: <br /><span class="text-sm text-red-500"
                  >(ít nhất 14 ngày kể từ hôm nay)</span
                ></label
              >
              <br />
              <input
                id="return-date"
                type="date"
                v-model="borrow.end"
                :min="minReturnDate"
                required
                class="mt-4 text-md bg-inherit border-black"
              />
            </div>
          </div>
        </div>

        <div class="checkbox-group mt-12">
          <input
            type="checkbox"
            id="terms-agree"
            v-model="termsAccepted"
            required
          />
          <label for="terms-agree">
            Tôi đã đọc và đồng ý với
            <span
              @click="viewTerms"
              class="text-brand-700 cursor-pointer hover:underline"
              >Điều khoản Dịch vụ</span
            >
            của thư viện.
          </label>
        </div>

        <button
          v-if="book.SOLUONG > 0"
          class="w-[38vw] bg-brand-600 text-2xl p-4 rounded-lg bottom-7 absolute text-white hover:bg-brand-700 transition-colors"
          :disabled="!termsAccepted"
          :class="{
            'opacity-50': !termsAccepted,
          }"
          @click="submitForm"
        >
          <i class="fa-solid fa-book"></i> Yêu cầu mượn sách
        </button>
        <button
          v-else
          class="w-[38vw] bg-brand-400 text-2xl p-4 rounded-lg bottom-7 absolute text-white opacity-70 cursor-not-allowed"
        >
          <i class="fa-solid fa-triangle-exclamation"></i> Sách này đã hết
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, reactive, defineProps } from "vue";
import axios from "axios";
import { format } from "date-fns";
import { useAuthStore } from "../../stores/auth";

const auth = useAuthStore();

// khai báo props
const props = defineProps({
  book: Object,
});

const borrowDateFormatted = computed(() => {
  return format(borrowDate.value, "dd/MM/yyyy");
});
const borrow = reactive({ start: borrowDateFormatted, end: "" });

// =====================xử lí mượn sách===========================

const today = new Date();
//Ngày Mượn: Mặc định là ngày hôm nay và không thay đổi
const borrowDate = ref(today);

// Định dạng ngày theo DD/MM/YYYY

const minReturnDate = computed(() => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 14); // Lấy ngày mai

  const yyyy = tomorrow.getFullYear();
  const mm = String(tomorrow.getMonth() + 1).padStart(2, "0"); // Tháng (0-11) + 1
  const dd = String(tomorrow.getDate()).padStart(2, "0");

  // TRẢ VỀ CHUỖI ĐÚNG ĐỊNH DẠNG: YYYY-MM-DD
  return `${yyyy}-${mm}-${dd}`;
});

const viewTerms = () => {
  const termsContent =
    "Đây là nội dung chi tiết của Điều khoản Dịch vụ của thư viện:\n- Mỗi đơn mượn sẽ chỉ mượn được 1 quyển sách\n- Khi đơn được duyệt( bạn có thể theo dõi trạng thái duyệt qua lịch sử mượn) bạn đến trực tiếp thư viện để nhận sách cũng như trả sách.\n- Bạn có thể mượn tối đa 5 quyển sách ở 1 thời điểm.\n- Khi có 1 quyển sách quá hạn trả, bạn sẽ không thể tiếp tục mượn trước khi quyển sách đó được trả.\n Mọi thắc mắc vui lòng đến trực tiếp thư viện.";

  alert(termsContent);
};
const termsAccepted = ref(false);
const submitForm = async () => {
  if (!auth.user) {
    alert("Vui lòng đăng nhập để mượn sách");
    return;
  }
  if (borrow.end) {
    console.log(`Mượn: ${borrow.start}, Trả: ${borrow.end}`);

    const muon = {
      ngayMuon: borrow.start,
      NgayTra: borrow.end,
      MaNv: null,
      MaDocGia: auth.user.id,
      MaSach: props.book._id,
      TrangThai: 0,
    };
    try {
      const res = await axios.post("http://localhost:3000/api/muon", muon);
      console.log(res.data);
      alert("Thêm đơn mượn thành công");
      // location.reload();// chuyen sang đăng nhập
    } catch (error) {
      alert(error.response.data.message);
    }
  } else {
    alert("Vui lòng chọn ngày trả sách.");
  }
};
</script>
