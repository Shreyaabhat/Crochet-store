const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.get('/stats', protect, authorize('admin'), adminController.getDashboardStats);
router.get('/artisans/pending', protect, authorize('admin'), adminController.getPendingArtisans);
router.put('/artisans/:id/approve', protect, authorize('admin'), adminController.approveArtisan);
router.put('/artisans/:id/reject', protect, authorize('admin'), adminController.rejectArtisan);
router.get('/users', protect, authorize('admin'), adminController.getAllUsers);
router.post('/categories', protect, authorize('admin'), adminController.createCategory);
router.put('/categories/:id', protect, authorize('admin'), adminController.updateCategory);
router.delete('/categories/:id', protect, authorize('admin'), adminController.deleteCategory);

module.exports = router;