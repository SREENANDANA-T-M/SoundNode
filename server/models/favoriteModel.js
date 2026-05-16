const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({

  title: String,

  artist: String,

  cover: String,

  audio: String

});

module.exports = mongoose.model('Favorite', favoriteSchema);