const mg = require('mongoose');
const ms = new mg.Schema({
  title: {
    type: String,
    required: true
  },
  director: {
    type: String,
    required: true
  },
  releaseYear: {
    type: Number,
    required: true
  },
  genre: {
    type: String,
    required: true
  }
});

const m = mg.model('Movie', ms);
module.exports = m;
