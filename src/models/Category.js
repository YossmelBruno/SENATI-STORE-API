//PASO 5: Modelo de Categoría (src/models/Category.js)
const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: String,
  icon: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Category', categorySchema);