const { Router } = require('express');
const auth = require('../middlewares/auth');
const requireRoles = require('../middlewares/requireRoles');
const { User } = require('../models');
const statsController = require('../controllers/stats.controller');

const router = Router();

router.get('/' , auth, statsController.getStats);

module.exports = router;