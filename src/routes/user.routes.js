const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// Debug middleware to log requests
router.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

router.post('/register', userController.register);
router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);

module.exports = router;