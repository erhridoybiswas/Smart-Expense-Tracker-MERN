const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, required: true },
  month: { type: String, required: true }, // format "2026-05"
  limit: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Budget', budgetSchema);