const User = require('../models/user.model');

exports.register = (req, res) => {
    try {
        const { name, email } = req.body;
        
        if (!name || !email) {
            return res.status(400).json({ 
                success: false, 
                error: 'Name and email are required' 
            });
        }

        const user = User.create({ name, email });
        res.status(201).json({ 
            success: true, 
            data: user,
            message: 'User registered successfully'
        });
    } catch (error) {
        res.status(400).json({ 
            success: false, 
            error: error.message 
        });
    }
};

exports.getUsers = (req, res) => {
    try {
        const users = User.findAll();
        res.json({ 
            success: true, 
            data: users,
            count: users.length
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

exports.getUser = (req, res) => {
    try {
        const user = User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                error: 'User not found' 
            });
        }
        res.json({ 
            success: true, 
            data: user 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};