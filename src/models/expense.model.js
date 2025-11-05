const expenses = [];

class Expense {
    constructor(name, amount, participants = []) {
        this.id = Date.now().toString();
        this.name = name;
        this.amount = parseFloat(amount);
        this.participants = participants;
        this.createdAt = new Date();
    }

    static findAll() {
        return expenses;
    }

    static findById(id) {
        return expenses.find(expense => expense.id === id);
    }

    static create(expenseData) {
        const expense = new Expense(expenseData.name, expenseData.amount, expenseData.participants);
        expenses.push(expense);
        return expense;
    }

    static update(id, updateData) {
        const expense = this.findById(id);
        if (expense) {
            Object.assign(expense, updateData);
            if (updateData.amount) expense.amount = parseFloat(updateData.amount);
        }
        return expense;
    }

    static delete(id) {
        const index = expenses.findIndex(expense => expense.id === id);
        if (index !== -1) {
            return expenses.splice(index, 1)[0];
        }
        return null;
    }
}

module.exports = Expense;