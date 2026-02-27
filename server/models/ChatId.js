import mongoose from 'mongoose';

const ChatSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    default: 'New Consultation'
  }
}, { timestamps: true });

const Chat = mongoose.model('Chat', ChatSchema);
export default Chat;