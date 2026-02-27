import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
  chatId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chat',
    required: true,
    index: true
  },
  role: {
    type: String,
    enum: ['user', 'ai'],
    required: true
  },
  content: {
    type: String,
    required: false
  },
  imageUrl: {
    type: String,
    required: false
  }
}, { timestamps: true });

const Message = mongoose.model('Message', MessageSchema);
export default Message;



