const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true
  },
  imageUrl: {
    type: String,
    default: ''
  },
  demoLink: {
    type: String,
    default: '',
    trim: true
  },
  githubLink: {
    type: String,
    default: '',
    trim: true
  },
  technologies: {
    type: [String],
    default: []
  }
});

const experienceSchema = new mongoose.Schema({
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Role/Position is required'],
    trim: true
  },
  startDate: {
    type: String,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: String,
    default: 'Present'
  },
  description: {
    type: String,
    default: '',
    trim: true
  }
});

const certificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Certification title is required'],
    trim: true
  },
  issuer: {
    type: String,
    default: '',
    trim: true
  },
  date: {
    type: String,
    default: ''
  },
  credentialUrl: {
    type: String,
    default: '',
    trim: true
  },
  imageUrl: {
    type: String,
    default: ''
  }
});

const achievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Achievement title is required'],
    trim: true
  },
  description: {
    type: String,
    default: '',
    trim: true
  },
  date: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: '🏆'
  },
  proofImageUrl: {
    type: String,
    default: ''
  }
});

const toolSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Tool name is required'],
    trim: true
  },
  logoUrl: {
    type: String,
    default: ''
  }
});

const portfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    personalInfo: {
      fullName: { type: String, default: '', trim: true },
      title: { type: String, default: '', trim: true },
      bio: { type: String, default: '', trim: true },
      avatarUrl: { type: String, default: '' },
      location: { type: String, default: '', trim: true },
      resumeUrl: { type: String, default: '' }
    },
    skills: {
      type: [String],
      default: []
    },
    projects: [projectSchema],
    experience: [experienceSchema],
    certifications: [certificationSchema],
    achievements: [achievementSchema],
    tools: [toolSchema],
    socialLinks: {
      github: { type: String, default: '', trim: true },
      linkedin: { type: String, default: '', trim: true },
      twitter: { type: String, default: '', trim: true },
      portfolio: { type: String, default: '', trim: true },
      email: { type: String, default: '', trim: true }
    },
    customization: {
      themeColor: { type: String, default: '#6D28D9' },
      templateStyle: { type: String, default: 'futuristic' }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Portfolio', portfolioSchema);
