// main.js

document.addEventListener('DOMContentLoaded', () => {
    const expenseForm = document.getElementById('expense-form');
    const expenseList = document.getElementById('expense-list');

    expenseForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        
        const formData = new FormData(expenseForm);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/expenses', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                const expense = await response.json();
                addExpenseToList(expense);
                expenseForm.reset();
            } else {
                console.error('Error adding expense:', response.statusText);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    });

    function addExpenseToList(expense) {
        const listItem = document.createElement('li');
        listItem.textContent = `${expense.description}: $${expense.amount} on ${new Date(expense.date).toLocaleDateString()}`;
        expenseList.appendChild(listItem);
    }
});