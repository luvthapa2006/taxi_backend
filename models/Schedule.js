const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  busName: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: [
      'Sedan (4+1)',
      'SUV (6+1)'
    ]
  },
  origin: {
    type: String,
    required: true,
    trim: true
  },
  destination: {
    type: String,
    required: true,
    trim: true
  },
  pickupPoint: {
    type: String,
    trim: true,
    default: ''
  },
  dropPoint: {
    type: String,
    trim: true,
    default: ''
  },
  durationHours: {
    type: Number,
    default: 0,
    min: 0
  },
  durationMins: {
    type: Number,
    default: 0,
    min: 0,
    max: 59
  },
  departureTime: {
    type: Date,
    required: true
  },
  arrivalTime: {
    type: Date,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  bookedSeats: [{
    type: String,
    default: []
  }],
  totalSeats: {
    type: Number,
    default: 4   // Sedan default; SUV = 6
  },
  isActive: {
    type: Boolean,
    default: true
  },
  scheduleMode: { type: String, default: 'specific' },
  rangeStart:   { type: String, default: '' },
  rangeEnd:     { type: String, default: '' },
  daysOfWeek:   [{ type: Number }],
  cancelledDates: [{ type: String }]
}, {
  timestamps: true
});

scheduleSchema.index({ origin: 1, destination: 1, departureTime: 1 });

module.exports = mongoose.model('Schedule', scheduleSchema);
