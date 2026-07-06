const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
    },
    biography: {
      type: String,
      required: [true, 'Biography is required'],
      trim: true,
    },
    birthYear: {
      type: Number,
      required: [true, 'Birth year is required'],
      min: [1000, 'Birth year must be a valid year'],
    },
    nationality: {
      type: String,
      required: [true, 'Nationality is required'],
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Author', authorSchema);
