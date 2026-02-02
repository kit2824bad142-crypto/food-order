const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  pricePerDay: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  available: { type: Boolean, default: true },
  description: String,
  type: String, // e.g., SUV, Sedan
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Car', carSchema);
