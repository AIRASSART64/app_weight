const {Router} = require('express');
const auth = require('../middlewares/auth');
const isOwner = require('../middlewares/isOwner');
const {Weight} = require('../models');
const requireRoles = require('../middlewares/requireRoles');
const weightController = require('../controllers/weight.controller');

const router = Router();

router.get('/', auth , requireRoles('admin') , weightController.listWeights);
router.get('/:id', auth , isOwner(Weight), weightController.getWeightById);
router.post('/', auth , weightController.createWeight);
router.put('/:id', auth , isOwner(Weight), weightController.updateWeight);
router.delete('/:id', auth , isOwner(Weight) , weightController.deleteWeight);


module.exports = router;



