import mongoose from 'mongoose';

const TeamSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  captain1: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Captain',
    required: true
  },
  captain2: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Captain',
    required: true
  },
  team1: {
    name: {
      type: String,
      default: 'Team A'
    },
    captain: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Captain'
    },
    players: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Player'
    }]
  },
  team2: {
    name: {
      type: String,
      default: 'Team B'
    },
    captain: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Captain'
    },
    players: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Player'
    }]
  },
  isComplete: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Team || mongoose.model('Team', TeamSchema);
