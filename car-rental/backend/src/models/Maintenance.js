const mongoose = require('mongoose');
module.exports = mongoose.model('Maintenance', new mongoose.Schema({
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
  type:    { type: String, enum: ['routine','repair','inspection','damage'], required: true },
  description: String,
  cost: Number,
  date: { type: Date, default: Date.now },
  performedBy: String,
  nextDueDate: Date,
  documents: [String],
}, { timestamps: true }));
