const express = require('express');

const router = express.Router();

const Song = require('../models/songModel');



// GET ALL SONGS
router.get('/', async (req, res) => {

  try {

    const songs = await Song.find();

    res.json(songs);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});



// SEARCH SONGS
router.get('/search/:query', async (req, res) => {

  try {

    const songs = await Song.find({

      title: {
        $regex: req.params.query,
        $options: 'i'
      }

    });

    res.json(songs);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});



module.exports = router;