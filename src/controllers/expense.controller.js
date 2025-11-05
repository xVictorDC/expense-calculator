const Expense = require('../models/expense.model');

exports.listExpenses = (req, res) => {
    try {
        const expenses = Expense.findAll();
        res.json({ 
            success: true, 
            data: expenses,
            count: expenses.length
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

exports.createExpense = (req, res) => {
    try {
        const { name, amount, participants } = req.body;
        
        if (!name || !amount) {
            return res.status(400).json({ 
                success: false, 
                error: 'Name and amount are required' 
            });
        }

        if (isNaN(amount) || amount <= 0) {
            return res.status(400).json({ 
                success: false, 
                error: 'Amount must be a positive number' 
            });
        }

        const expense = Expense.create({ name, amount, participants });
        res.status(201).json({ 
            success: true, 
            data: expense,
            message: 'Expense created successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

exports.getExpense = (req, res) => {
    try {
        const expense = Expense.findById(req.params.id);
        if (!expense) {
            return res.status(404).json({ 
                success: false, 
                error: 'Expense not found' 
            });
        }
        res.json({ 
            success: true, 
            data: expense 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

exports.updateExpense = (req, res) => {
    try {
        const expense = Expense.update(req.params.id, req.body);
        if (!expense) {
            return res.status(404).json({ 
                success: false, 
                error: 'Expense not found' 
            });
        }
        res.json({ 
            success: true, 
            data: expense,
            message: 'Expense updated successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

exports.deleteExpense = (req, res) => {
    try {
        const expense = Expense.delete(req.params.id);
        if (!expense) {
            return res.status(404).json({ 
                success: false, 
                error: 'Expense not found' 
            });
        }
        res.json({ 
            success: true, 
            data: expense,
            message: 'Expense deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};