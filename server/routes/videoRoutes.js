import express from 'express';
import Video from '../models/Video.js';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ INIT DATABASE (POST – NO CACHE)
router.post('/init', async (req, res) => {
  try {
    const filePath = path.join(__dirname, '../dummyData.json');
    const data = await fs.readFile(filePath, 'utf-8');
    const dummyData = JSON.parse(data);

    await Video.deleteMany({});
    await Video.insertMany(dummyData);

    res.status(200).json({ message: 'Database initialized' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ALL VIDEOS
router.get('/', async (req, res) => {
  try {
    const videos = await Video.find();
    res.status(200).json(videos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// LIKE VIDEO
router.post('/:id/like', async (req, res) => {
  try {
    const { userId } = req.body;

    const video = await Video.findOne({ id: req.params.id });
    if (!video) return res.status(404).json({ error: 'Video not found' });

    video.likedBy = video.likedBy || [];
    video.likes = video.likes || 0;

    const liked = video.likedBy.includes(userId);

    if (liked) {
      video.likes--;
      video.likedBy = video.likedBy.filter(id => id !== userId);
    } else {
      video.likes++;
      video.likedBy.push(userId);
    }

    await video.save();
    res.status(200).json({ likes: video.likes, liked: !liked });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// SHARE VIDEO
router.post('/:id/share', async (req, res) => {
  try {
    const video = await Video.findOne({ id: req.params.id });
    if (!video) return res.status(404).json({ error: 'Video not found' });

    video.shares = (video.shares || 0) + 1;
    video.shareData = video.shareData || [];
    video.shareData.push({ platform: 'web' });

    await video.save();
    res.status(200).json({ shares: video.shares });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ADD COMMENT
router.post('/:id/comment', async (req, res) => {
  try {
    const { user, text } = req.body;

    const video = await Video.findOne({ id: req.params.id });
    if (!video) return res.status(404).json({ error: 'Video not found' });

    video.comments = video.comments || [];
    video.comments.push({ user, text });

    await video.save();
    res.status(200).json(video.comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
