const mongoose = require('mongoose');
const path = require('path');
const { SACH, NXB } = require(path.resolve(__dirname, '../models/book.model.js'));

const run = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/ThuVien');
    console.log('Connected to MongoDB');

    const nxbs = await NXB.find({}).lean();
    if (nxbs.length === 0) {
      console.error('Không tìm thấy nhà xuất bản nào.');
      process.exit(1);
    }

    const nxbByName = new Map(
      nxbs.map((nxb) => [nxb.TENNXB?.trim().toLowerCase(), nxb._id])
    );
    const fallbackPublishers = nxbs.map((nxb) => nxb._id);

    const books = await SACH.find({}).lean();
    const changes = [];
    const warnings = [];

    let fallbackIndex = 0;
    for (const book of books) {
      let raw = book.MANXB;
      if (raw && typeof raw === 'object') {
        if (raw.$oid) {
          raw = raw.$oid;
        } else if (raw._bsontype === 'ObjectID') {
          raw = raw.toString();
        } else {
          raw = JSON.stringify(raw);
        }
      }

      const normalized = typeof raw === 'string' ? raw.trim() : '';
      let publisherId = null;

      if (normalized) {
        if (mongoose.Types.ObjectId.isValid(normalized)) {
          const exists = nxbs.some((nxb) => nxb._id.toString() === normalized);
          if (exists) {
            continue;
          }
        }

        publisherId = nxbByName.get(normalized.toLowerCase());
      }

      if (!publisherId && book.TENNXB) {
        publisherId = nxbByName.get(book.TENNXB.trim().toLowerCase());
      }

      if (!publisherId) {
        publisherId = fallbackPublishers[fallbackIndex % fallbackPublishers.length];
        fallbackIndex += 1;
        warnings.push({ bookId: book._id, manxb: raw, reason: 'forced fallback assignment' });
      }

      await SACH.updateOne({ _id: book._id }, { $set: { MANXB: publisherId } });
      changes.push({ bookId: book._id, oldMANXB: raw, newMANXB: publisherId.toString() });
    }

    console.log(`Updated ${changes.length} books.`);
    console.log('Warnings:', warnings.length);
    if (warnings.length > 0) console.log(warnings.slice(0, 10));
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
