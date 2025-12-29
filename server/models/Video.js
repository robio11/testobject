import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  user: String,
  text: String,
  timestamp: { type: Date, default: Date.now }
});

const videoSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  description: String,
  videoUrl: String,
  thumbnailUrl: String,
  likes: { type: Number, default: 0 },
  likedBy: [String], // Store user IDs or IPs
  shares: { type: Number, default: 0 },
  shareData: [{
    platform: String,
    timestamp: { type: Date, default: Date.now }
  }],
  comments: [commentSchema],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Video', videoSchema);