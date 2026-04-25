const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../../.env") });

const { DOCGIA, MUON } = require("../models/book.model");

// Mocking the checkAndUpdateOverdue logic to test it locally
const checkAndUpdateOverdue = async (readerId) => {
  try {
    const today = new Date();
    const activeLoans = await MUON.find({
      MaDocGia: readerId,
      TrangThai: { $in: [1, 2] },
      NgayTra: { $lt: today }
    });

    const isOverdue = activeLoans.length > 0 ? 1 : 0;
    await DOCGIA.findByIdAndUpdate(readerId, { QuaHanTra: isOverdue });
    return isOverdue;
  } catch (error) {
    console.error("Error:", error);
    return 0;
  }
};

const verifyLogic = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/my_database";
    await mongoose.connect(mongoUri);
    
    // 1. Tìm user test
    const user = await DOCGIA.findOne({ Username: "test_user_trehan" });
    if (!user) {
      console.log("Không tìm thấy user test. Vui lòng chạy seed script trước.");
      process.exit(1);
    }

    // 2. Reset trạng thái về 0
    await DOCGIA.findByIdAndUpdate(user._id, { QuaHanTra: 0 });
    console.log("Đã reset QuaHanTra về 0.");

    // 3. Chạy logic kiểm tra
    console.log("Đang chạy logic kiểm tra tự động...");
    const status = await checkAndUpdateOverdue(user._id);
    
    // 4. Kiểm tra kết quả
    const updatedUser = await DOCGIA.findById(user._id);
    console.log("Trạng thái sau khi check:", updatedUser.QuaHanTra);
    
    if (updatedUser.QuaHanTra === 1) {
      console.log("✅ THÀNH CÔNG: Hệ thống đã tự động nhận diện quá hạn!");
    } else {
      console.log("❌ THẤT BẠI: Hệ thống không cập nhật trạng thái quá hạn.");
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

verifyLogic();
