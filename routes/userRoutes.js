const express = require('express');
const router = express.Router();
const controles = require('../controles/controles');

//Rutas para las operaciones crud
router.get('/', controles.getUsers);
router.get('/:id', controles.getUserById);
router.post('/', controles.createUser);
router.put('/:id', controles.updateUser);
router.delete('/:id', controles.deleteUser);

module.exports = router;
