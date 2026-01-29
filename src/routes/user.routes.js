const express = require('express');
const router = express.Router()
const { createUserController, getUsersController } = require('../controller/user.controller');

router.get('/', getUsersController);
router.post('/', createUserController);

module.exports = router;