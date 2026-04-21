const express = require('express');
const router = express.Router();
const controller = require('../controllers/student.controller1');
const validate = require('../middlewares/validation.middleware');

router.post('/', validate, controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.put('/:id', validate, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;