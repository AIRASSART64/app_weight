const { Router } = require('express');
const auth = require('../middlewares/auth');
const requireRoles = require('../middlewares/requireRoles');
const isOwner = require('../middlewares/isOwner');
const { User } = require('../models');
const profileController = require('../controllers/profile.controller');

const router = Router();


router.get('/', auth, requireRoles('admin'), profileController.listUsers);

router.get('/:id', auth, isOwner(User), profileController.getUserById);

router.post('/', requireRoles('admin'), profileController.createUser);

router.put('/:id', auth, isOwner(User), profileController.updateUser);

router.delete('/:id', auth, requireRoles('admin'), profileController.deleteUser);

module.exports = router;

