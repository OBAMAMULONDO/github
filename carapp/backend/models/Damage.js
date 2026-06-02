const mongoose = require('mongoose');

const damageSchema = new mongoose.Schema(
  {
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    severity: { type: String, enum: ['minor', 'moderate', 'severe'], default: 'minor' },
    description: String,
    images: [String],
    repairCost: { type: Number, default: 0 },
    status: { type: String, enum: ['reported', 'in_repair', 'resolved'], default: 'reported' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Damage', damageSchema);
