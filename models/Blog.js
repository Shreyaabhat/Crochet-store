// backend/models/Blog.js
const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  content: {
    type: String,
    required: true
  },
  excerpt: {
    type: String,
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  featuredImage: {
    url: String,
    public_id: String
  },
  category: {
    type: String,
    required: true,
    enum: ['Tutorial', 'Tips', 'Story', 'Product Care', 'Inspiration', 'News']
  },
  tags: [{
    type: String
  }],
  published: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  }
}, { 
  timestamps: true 
});

const Blog = mongoose.model('Blog', blogSchema);

module.exports = { Review, Blog };