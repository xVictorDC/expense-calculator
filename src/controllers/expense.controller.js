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
        // Support both shapes: { item, price, participants } and { name, amount, participants }
        const rawItem = req.body.item ?? req.body.name;
        const rawPrice = req.body.price ?? req.body.amount;
        let rawParticipants = req.body.participants ?? req.body.participant;

        // If participants is a single comma-separated string (from form submit), split it
        if (typeof rawParticipants === 'string') {
            rawParticipants = rawParticipants
                .split(',')
                .map(s => s.trim())
                .filter(Boolean);
        }

        // Basic validation
        if (!rawItem || rawPrice == null || !rawParticipants || !Array.isArray(rawParticipants) || rawParticipants.length === 0) {
            return res.status(400).json({ 
                success: false,
                error: 'Invalid input: item/name, price/amount and participants are required'
            });
        }

        const numericPrice = parseFloat(rawPrice);
        if (isNaN(numericPrice) || numericPrice <= 0) {
            return res.status(400).json({ 
                success: false,
                error: 'Price must be a positive number'
            });
        }

        // Hitung pembagian harga per orang (dibulatkan ke 2 desimal)
        const pricePerPerson = parseFloat((numericPrice / rawParticipants.length).toFixed(2));

        // Buat data pembagian biaya per orang
        const expenseDistribution = rawParticipants.map(name => ({
            name,
            share: pricePerPerson
        }));

        // Simpan menggunakan model Expense
        const expenseData = {
            name: rawItem,
            amount: numericPrice,
            participants: expenseDistribution
        };

        const expense = Expense.create(expenseData);

        res.status(201).json({ 
            success: true, 
            data: expense,
            message: 'Expense created and shared evenly'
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