const Portfolio = require('../models/Portfolio');
const User = require('../models/User');

// @desc    Get current user's portfolio
// @route   GET /api/portfolio
// @access  Private
exports.getPortfolio = async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ user: req.user.id });

    if (!portfolio) {
      portfolio = await Portfolio.create({
        user: req.user.id,
        personalInfo: {
          fullName: req.user.username,
          title: 'Developer',
          bio: 'Welcome to my portfolio!',
          avatarUrl: '',
          location: '',
          resumeUrl: ''
        }
      });
    }

    res.json({ success: true, data: portfolio });
  } catch (error) {
    console.error('Get portfolio error:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving portfolio' });
  }
};

// @desc    Create or update user's portfolio
// @route   PUT /api/portfolio
// @access  Private
exports.updatePortfolio = async (req, res) => {
  try {
    const { personalInfo, skills, projects, experience, certifications, achievements, tools, socialLinks, customization } = req.body;

    const portfolioFields = {
      personalInfo: personalInfo || {},
      skills: skills || [],
      projects: projects || [],
      experience: experience || [],
      certifications: certifications || [],
      achievements: achievements || [],
      tools: tools || [],
      socialLinks: socialLinks || {},
      customization: customization || {}
    };

    let portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user.id },
      { $set: portfolioFields },
      { new: true, runValidators: true }
    );

    res.json({ success: true, data: portfolio });
  } catch (error) {
    console.error('Update portfolio error:', error);
    res.status(500).json({ success: false, message: 'Server error updating portfolio' });
  }
};

// @desc    Upload portfolio image (avatar or project image or certification image)
// @route   POST /api/portfolio/upload
// @access  Private
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload an image file' });
    }
    const fileUrl = `/uploads/${req.file.filename}`;
    res.status(200).json({ success: true, url: fileUrl });
  } catch (error) {
    console.error('Upload image error:', error);
    res.status(500).json({ success: false, message: 'Server error during image upload' });
  }
};

// @desc    Upload resume PDF
// @route   POST /api/portfolio/upload-resume
// @access  Private
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a PDF file' });
    }
    const fileUrl = `/uploads/${req.file.filename}`;

    // Persist resumeUrl to portfolio immediately
    await Portfolio.findOneAndUpdate(
      { user: req.user.id },
      { $set: { 'personalInfo.resumeUrl': fileUrl } },
      { new: true }
    );

    res.status(200).json({ success: true, url: fileUrl });
  } catch (error) {
    console.error('Upload resume error:', error);
    res.status(500).json({ success: false, message: 'Server error during resume upload' });
  }
};

// @desc    Get public portfolio by username
// @route   GET /api/portfolio/public/:username
// @access  Public
exports.getPublicPortfolio = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username: { $regex: new RegExp(`^${username}$`, 'i') } });

    if (!user) {
      return res.status(404).json({ success: false, message: 'Portfolio not found (User does not exist)' });
    }

    const portfolio = await Portfolio.findOne({ user: user._id });

    if (!portfolio) {
      return res.status(404).json({ success: false, message: 'Portfolio details not configured yet' });
    }

    res.json({
      success: true,
      data: {
        username: user.username,
        personalInfo: portfolio.personalInfo,
        skills: portfolio.skills,
        projects: portfolio.projects,
        experience: portfolio.experience,
        certifications: portfolio.certifications,
        achievements: portfolio.achievements,
        tools: portfolio.tools,
        socialLinks: portfolio.socialLinks,
        customization: portfolio.customization,
        updatedAt: portfolio.updatedAt
      }
    });
  } catch (error) {
    console.error('Get public portfolio error:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving public portfolio' });
  }
};
