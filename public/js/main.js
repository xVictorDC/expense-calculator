document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('expenseForm');
    const container = document.getElementById('expensesContainer');

    async function loadExpenses() {
        try {
            const res = await fetch('/api/expenses');
            if (!res.ok) throw new Error('Failed to load expenses');
            const body = await res.json();
            if (!body.success) throw new Error(body.error || 'Error');

            container.innerHTML = '';
            const list = body.data || [];
            if (list.length === 0) {
                container.innerHTML = '<p>No expenses yet.</p>';
                return;
            }

            const ul = document.createElement('ul');
            list.forEach(exp => {
                const li = document.createElement('li');
                li.textContent = `${exp.name} — ${exp.amount} (created: ${new Date(exp.createdAt).toLocaleString()})`;
                ul.appendChild(li);
            });
            container.appendChild(ul);
        } catch (err) {
            console.error(err);
            container.innerHTML = '<p>Error loading expenses.</p>';
        }
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const amount = document.getElementById('amount').value;
        const participants = document.getElementById('participants').value;

        try {
            const res = await fetch('/api/expenses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, amount, participants })
            });

            const data = await res.json();
            if (!res.ok) {
                alert(data.error || 'Failed to add expense');
                return;
            }

            // Clear form
            form.reset();

            // Refresh list
            await loadExpenses();

            alert(data.message || 'Expense added');
        } catch (err) {
            console.error(err);
            alert('Error adding expense');
        }
    });

    // Initial load
    loadExpenses();
});
