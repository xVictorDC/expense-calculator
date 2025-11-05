const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expense.controller');

// Debug middleware to log requests
router.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

// Web interface route
router.get('/page', (req, res) => {
    res.render('expense');
});

// API routes
router.get('/', expenseController.listExpenses);
router.post('/', expenseController.createExpense);
router.get('/:id', expenseController.getExpense);
router.put('/:id', expenseController.updateExpense);
router.delete('/:id', expenseController.deleteExpense);

module.exports = router;