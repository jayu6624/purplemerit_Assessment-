const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  changePassword
} = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');
const {
  profileUpdateValidation,
  passwordChangeValidation
} = require('../middleware/validation');

// All routes are protected
router.use(protect);

router.get('/', getProfile);
router.patch('/', profileUpdateValidation, updateProfile);
router.patch('/password', passwordChangeValidation, changePassword);

module.exports = router;
