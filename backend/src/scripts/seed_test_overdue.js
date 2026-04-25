const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../../.env") });

const { SACH, NXB, DOCGIA, MUON, LOAI } = require("../models/book.model");

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/my_database";
    await mongoose.connect(mongoUri);
    console.log("Đã kết nối MongoDB để tạo dữ liệu test...");

    // 1. Xóa dữ liệu cũ để tránh trùng lặp khi test
    await Promise.all([
      NXB.deleteMany({ TENNXB: "NXB Giáo Dục (Test)" }),
      LOAI.deleteMany({ TenTheLoai: "Cổ tích (Test)" }),
      SACH.deleteMany({ TENSACH: "Sách Test Trễ Hạn" }),
      DOCGIA.deleteMany({ Username: "test_user_trehan" }),
      MUON.deleteMany({}) // Xóa hết đơn mượn để nhìn cho rõ
    ]);

    // 2. Tạo Nhà Xuất Bản
    const nxb = await new NXB({
      TENNXB: "NXB Giáo Dục (Test)",
      DIACHI: "Hà Nội",
      SOLUONG: 1,
      XOA: 0
    }).save();

    // 3. Tạo Thể Loại
    const theLoai = await new LOAI({
      TenTheLoai: "Cổ tích (Test)",
      SOLUONG: 1,
      XOA: 0
    }).save();

    // 4. Tạo Sách
    const sach = await new SACH({
      TENSACH: "Sách Test Trễ Hạn",
      TACGIA: "Nhiều tác giả",
      DONGIA: 50000,
      NAMXUATBAN: 2024,
      MANXB: nxb._id,
      SOLUONG: 10,
      THELOAI: theLoai._id,
      XOA: 0,
      LUOTMUON: 1
    }).save();

    // 5. Tạo Độc Giả (Người này đang bị đánh dấu quá hạn trong DB)
    const reader = await new DOCGIA({
      Username: "test_user_trehan",
      Ho: "Nguyễn",
      Ten: "Văn Trễ",
      MatKhau: "123",
      DienThoai: "0123456789",
      XOA: 0,
      SachChuaTra: 1,
      QuaHanTra: 1 // Đánh dấu là đã quá hạn để test logic chặn mượn
    }).save();

    // 6. Tạo Đơn Mượn (Ngày trả là 5 ngày trước - để hiện nhãn Quá Hạn trên UI)
    const homNay = new Date();
    const ngayMuon = new Date();
    ngayMuon.setDate(homNay.getDate() - 10); // Mượn 10 ngày trước
    
    const ngayTraDuKien = new Date();
    ngayTraDuKien.setDate(homNay.getDate() - 5); // Hạn trả là 5 ngày trước

    await new MUON({
      MaDocGia: reader._id,
      MaSach: sach._id,
      NgayMuon: ngayMuon,
      NgayTra: ngayTraDuKien,
      TrangThai: 2, // 2: Đã đến nhận sách (đang mượn)
      XOA: 0
    }).save();

    console.log("-----------------------------------------");
    console.log("TẠO DỮ LIỆU TEST THÀNH CÔNG!");
    console.log("1. Độc giả: test_user_trehan / MK: 123 (Đã bị set QuaHanTra = 1)");
    console.log("2. Một đơn mượn quá hạn 5 ngày đã được tạo.");
    console.log("Bây giờ bạn có thể mở web để kiểm tra.");
    console.log("-----------------------------------------");

    process.exit(0);
  } catch (err) {
    console.error("Lỗi khi tạo dữ liệu:", err);
    process.exit(1);
  }
};

seedData();
