const express = require('express');

const router = express.Router();

const Favorite = require('../models/favoriteModel');



// GET FAVORITES
router.get('/', async (req, res) => {

  try {

    const favorites = await Favorite.find();

    res.json(favorites);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});



// ADD FAVORITE
router.post('/', async (req, res) => {

  try {

    // CHECK EXISTING
    const existing = await Favorite.findOne({

      title: req.body.title

    });

    if (existing) {

      return res.status(400).json({

        message: 'Song already in favorites'

      });

    }

    const favorite = new Favorite({

      title: req.body.title,

      artist: req.body.artist,

      cover: req.body.cover,

      audio: req.body.audio

    });

    const saved = await favorite.save();

    res.json(saved);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// REMOVE FAVORITE
router.delete('/:id', async (req, res) => {

  try {

    await Favorite.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: 'Removed from favorites'
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;