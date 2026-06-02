const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema(
  {
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
    type: { type: String, enum: ['service', 'repair', 'inspection', 'other'], default: 'service' },
    description: String,
    cost: { type: Number, default: 0 },
    performedBy: String,
    performedAt: { type: Date, default: Date.now },
    nextDueAt: Date,
    odometer: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Maintenance', maintenanceSchema);
