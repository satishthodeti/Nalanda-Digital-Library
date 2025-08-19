import mongoose from 'mongoose';

const borrowRecordSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true, index: true },
    borrowDate: { type: Date, default: Date.now },
    returnDate: { type: Date },
    status: { type: String, enum: ['borrowed', 'returned'], default: 'borrowed', index: true },
  },
  { timestamps: false }
);

borrowRecordSchema.index({ userId: 1, bookId: 1, status: 1 });

export const BorrowRecord = mongoose.model('BorrowRecord', borrowRecordSchema);


