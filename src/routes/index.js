const { Router } = require('express');
const authMiddleware = require('../middlewares/auth');

const router = Router();

router.use('/auth', require('./auth.routes'));
router.use('/profiles', require('./profile.routes'));
router.use('/weights', require('./weight.routes'));
router.use('/stats', require('./stats.routes'));

module.exports = router;