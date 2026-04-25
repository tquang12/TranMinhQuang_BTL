const mongoose = require("mongoose");
const { SACH, LOAI } = require("../models/book.model");

const MONGO_URI = "mongodb://127.0.0.1:27017/ThuVien";

(async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    const books = await SACH.find().lean();
    const categoryIds = [
      ...new Set(
        books
          .map((book) => book.THELOAI)
          .filter((id) => id && mongoose.Types.ObjectId.isValid(id.toString()))
          .map((id) => id.toString())
      ),
    ];

    const existingCategories = await LOAI.find({ _id: { $in: categoryIds } }).lean();
    const existingIds = new Set(existingCategories.map((cat) => cat._id.toString()));
    const created = [];
    let nextIndex = 1;

    for (const id of categoryIds) {
      if (!existingIds.has(id)) {
        const name = `Thể loại ${nextIndex++}`;
        const category = new LOAI({
          _id: id,
          TenTheLoai: name,
          XOA: 0,
          SOLUONG: 0,
        });
        await category.save();
        created.push({ id, TenTheLoai: name });
      }
    }

    let defaultCategory = await LOAI.findOne({ TenTheLoai: "Chưa phân loại" });
    if (!defaultCategory) {
      defaultCategory = await new LOAI({
        TenTheLoai: "Chưa phân loại",
        XOA: 0,
        SOLUONG: 0,
      }).save();
    }

    const invalidBooks = books.filter(
      (book) =>
        !book.THELOAI ||
        book.THELOAI === "" ||
        !mongoose.Types.ObjectId.isValid(book.THELOAI.toString())
    );

    let invalidUpdated = 0;
    for (const book of invalidBooks) {
      await SACH.updateOne(
        { _id: book._id },
        { $set: { THELOAI: defaultCategory._id } }
      );
      invalidUpdated += 1;
    }

    const updatedBooks = await SACH.find().lean();
    const countByCategory = updatedBooks.reduce((acc, book) => {
      const catId = book.THELOAI && mongoose.Types.ObjectId.isValid(book.THELOAI.toString()) ? book.THELOAI.toString() : null;
      if (catId) {
        acc[catId] = (acc[catId] || 0) + 1;
      }
      return acc;
    }, {});

    for (const [categoryId, count] of Object.entries(countByCategory)) {
      await LOAI.updateOne({ _id: categoryId }, { $set: { SOLUONG: count } });
    }

    console.log(`Total books: ${books.length}`);
    console.log(`Created categories: ${created.length}`);
    console.log(`Updated invalid books: ${invalidUpdated}`);
    console.log("Done linking books to categories.");
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
})();
