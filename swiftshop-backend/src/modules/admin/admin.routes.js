const express = require('express');
const router = express.Router();
const { getAllUsers, restrictUser, approveSeller, getAllOrders } = require('./admin.controller');
const protect = require('../../middlewares/auth.middleware');
const authorize = require('../../middlewares/role.middleware');

router.use(protect, authorize('admin')); // كل الـ routes هنا للأدمن بس

router.get('/users', getAllUsers);
router.patch('/users/:id/restrict', restrictUser);
router.patch('/sellers/:id/approve', approveSeller);
router.get('/orders', getAllOrders);

module.exports = router;