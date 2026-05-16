const express = require('express');

const router = express.Router();

const Playlist = require('../models/playlistModel');



// GET ALL PLAYLISTS
router.get('/', async (req, res) => {

  try {

    const playlists = await Playlist
      .find()
      .populate('songs');

    res.json(playlists);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});



// CREATE PLAYLIST
router.post('/', async (req, res) => {

  try {

    const playlist = new Playlist({

      name: req.body.name,

      songs: []

    });

    const savedPlaylist = await playlist.save();

    res.json(savedPlaylist);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});



// DELETE PLAYLIST
router.delete('/:id', async (req, res) => {

  try {

    await Playlist.findByIdAndDelete(req.params.id);

    res.json({
      message: 'Playlist deleted'
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});



// ADD SONG TO PLAYLIST
router.put('/:id/add-song', async (req, res) => {

  try {

    const { songId } = req.body;

    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {

      return res.status(404).json({
        message: 'Playlist not found'
      });

    }

    // Prevent duplicate songs
    if (playlist.songs.includes(songId)) {

      return res.status(400).json({
        message: 'Song already exists'
      });

    }

    playlist.songs.push(songId);

    await playlist.save();

    // RETURN UPDATED PLAYLIST
    const updatedPlaylist = await Playlist
      .findById(req.params.id)
      .populate('songs');

    res.json({
      message: 'Song added to playlist',
      playlist: updatedPlaylist
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});



module.exports = router;