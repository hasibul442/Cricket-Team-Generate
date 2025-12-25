import mongoose from 'mongoose';

const PlayerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  jerseyNumber: {
    type: Number,
    default: 0
  },
  matchesPlayed: {
    type: Number,
    default: 0
  },
  average: {
    type: Number,
    default: 0,
    min: 0
  },
  strikeRate: {
    type: Number,
    default: 0,
    min: 0,
    max: 600
  },
  playerRating: {
    type: Number,
    min: 0,
    max: 100,
    default: 50
  },
  skillLevel: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Intermediate'
  },
  position: {
    type: String,
    enum: ['Batsman', 'Bowler', 'All-Rounder', 'Wicket-Keeper'],
    default: 'All-Rounder'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Player || mongoose.model('Player', PlayerSchema);
