const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  activateUser,
  deactivateUser
} = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { userIdValidation, paginationValidation } = require('../middleware/validation');

// All routes are protected and admin-only
router.use(protect);
router.use(adminOnly);

router.get('/', paginationValidation, getAllUsers);
router.patch('/:id/activate', userIdValidation, activateUser);
router.patch('/:id/deactivate', userIdValidation, deactivateUser);

module.exports = router;
