// Personal Finance Tracker Application
// This application provides comprehensive expense tracking, budget management, and financial reporting

class FinanceTracker {
    constructor() {
        this.transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        this.budgets = JSON.parse(localStorage.getItem('budgets')) || {};
        this.currentTab = 'dashboard';
        this.charts = {};
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSampleData();
        this.updateDashboard();
        this.renderTransactions();
        this.renderBudgets();
        this.showTab('dashboard');
    }

    // Load sample data for demonstration purposes
    loadSampleData() {
        if (this.transactions.length === 0) {
            const sampleTransactions = [
                {
                    id: Date.now() + 1,
                    type: 'expense',
                    amount: 45.50,
                    category: 'food',
                    description: 'Grocery shopping at Walmart',
                    date: this.getDateString(-2)
                },
                {
                    id: Date.now() + 2,
                    type: 'expense',
                    amount: 25.00,
                    category: 'transportation',
                    description: 'Gas station fill-up',
                    date: this.getDateString(-5)
                },
                {
                    id: Date.now() + 3,
                    type: 'income',
                    amount: 1200.00,
                    category: 'other',
                    description: 'Part-time job paycheck',
                    date: this.getDateString(-7)
                },
                {
                    id: Date.now() + 4,
                    type: 'expense',
                    amount: 12.99,
                    category: 'entertainment',
                    description: 'Netflix subscription',
                    date: this.getDateString(-10)
                },
                {
                    id: Date.now() + 5,
                    type: 'expense',
                    amount: 85.00,
                    category: 'bills',
                    description: 'Electricity bill payment',
                    date: this.getDateString(-12)
                }
            ];
            
            this.transactions = sampleTransactions;
            this.saveTransactions();
        }

        if (Object.keys(this.budgets).length === 0) {
            this.budgets = {
                food: 300,
                transportation: 150,
                entertainment: 100,
                bills: 200,
                shopping: 250,
                healthcare: 100,
                education: 150,
                other: 200
            };
            this.saveBudgets();
        }
    }

    // Helper function to get date string with offset
    getDateString(daysOffset = 0) {
        const date = new Date();
        date.setDate(date.getDate() + daysOffset);
        return date.toISOString().split('T')[0];
    }

    setupEventListeners() {
        // Navigation tab switching
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabId = e.target.id.replace('-tab', '');
                this.showTab(tabId);
            });
        });

        // Transaction form handling
        document.getElementById('add-transaction-btn').addEventListener('click', () => {
            this.showTransactionForm();
        });

        document.getElementById('cancel-transaction').addEventListener('click', () => {
            this.hideTransactionForm();
        });

        document.getElementById('transaction-form-element').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTransaction();
        });

        // Budget form handling
        document.getElementById('add-budget-btn').addEventListener('click', () => {
            this.showBudgetForm();
        });

        document.getElementById('cancel-budget').addEventListener('click', () => {
            this.hideBudgetForm();
        });

        document.getElementById('budget-form-element').addEventListener('submit', (e) => {
            e.preventDefault();
            this.setBudget();
        });

        // Search and filter functionality
        document.getElementById('search-transactions').addEventListener('input', () => {
            this.filterTransactions();
        });

        document.getElementById('filter-category').addEventListener('change', () => {
            this.filterTransactions();
        });

        // Report generation
        document.getElementById('generate-report').addEventListener('click', () => {
            this.generateReport();
        });

        // Set default date to today for new transactions
        document.getElementById('transaction-date').value = this.getDateString();
    }

    showTab(tabId) {
        // Update navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(`${tabId}-tab`).classList.add('active');

        // Show corresponding content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabId).classList.add('active');

        this.currentTab = tabId;

        // Update content when switching tabs
        if (tabId === 'dashboard') {
            this.updateDashboard();
        } else if (tabId === 'transactions') {
            this.renderTransactions();
        } else if (tabId === 'budgets') {
            this.renderBudgets();
        }
    }

    showTransactionForm() {
        document.getElementById('transaction-form').style.display = 'block';
        document.getElementById('transaction-amount').focus();
    }

    hideTransactionForm() {
        document.getElementById('transaction-form').style.display = 'none';
        document.getElementById('transaction-form-element').reset();
        document.getElementById('transaction-date').value = this.getDateString();
    }

    showBudgetForm() {
        document.getElementById('budget-form').style.display = 'block';
        document.getElementById('budget-amount').focus();
    }

    hideBudgetForm() {
        document.getElementById('budget-form').style.display = 'none';
        document.getElementById('budget-form-element').reset();
    }

    addTransaction() {
        const form = document.getElementById('transaction-form-element');
        const formData = new FormData(form);
        
        const transaction = {
            id: Date.now(),
            type: document.getElementById('transaction-type').value,
            amount: parseFloat(document.getElementById('transaction-amount').value),
            category: document.getElementById('transaction-category').value,
            description: document.getElementById('transaction-description').value,
            date: document.getElementById('transaction-date').value
        };

        this.transactions.unshift(transaction);
        this.saveTransactions();
        this.hideTransactionForm();
        this.renderTransactions();
        this.updateDashboard();
        
        // Show success feedback
        this.showNotification('Transaction added successfully!');
    }

    deleteTransaction(id) {
        if (confirm('Are you sure you want to delete this transaction?')) {
            this.transactions = this.transactions.filter(t => t.id !== id);
            this.saveTransactions();
            this.renderTransactions();
            this.updateDashboard();
            this.showNotification('Transaction deleted successfully!');
        }
    }

    setBudget() {
        const category = document.getElementById('budget-category').value;
        const amount = parseFloat(document.getElementById('budget-amount').value);
        
        this.budgets[category] = amount;
        this.saveBudgets();
        this.hideBudgetForm();
        this.renderBudgets();
        this.updateDashboard();
        
        this.showNotification('Budget updated successfully!');
    }

    renderTransactions() {
        const container = document.getElementById('transaction-list');
        
        if (this.transactions.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No transactions yet</h3>
                    <p>Start tracking your finances by adding your first transaction.</p>
                </div>
            `;
            return;
        }

        const transactionHTML = this.transactions.map(transaction => `
            <div class="transaction-item">
                <div class="transaction-details">
                    <h4>${transaction.description}</h4>
                    <p>${this.getCategoryName(transaction.category)} • ${this.formatDate(transaction.date)}</p>
                </div>
                <div style="display: flex; align-items: center;">
                    <span class="transaction-amount ${transaction.type}">
                        ${transaction.type === 'income' ? '+' : '-'}$${transaction.amount.toFixed(2)}
                    </span>
                    <button class="delete-btn" onclick="financeTracker.deleteTransaction(${transaction.id})">
                        Delete
                    </button>
                </div>
            </div>
        `).join('');

        container.innerHTML = transactionHTML;
    }

    filterTransactions() {
        const searchTerm = document.getElementById('search-transactions').value.toLowerCase();
        const categoryFilter = document.getElementById('filter-category').value;
        
        let filteredTransactions = this.transactions;

        if (searchTerm) {
            filteredTransactions = filteredTransactions.filter(t => 
                t.description.toLowerCase().includes(searchTerm) ||
                this.getCategoryName(t.category).toLowerCase().includes(searchTerm)
            );
        }

        if (categoryFilter) {
            filteredTransactions = filteredTransactions.filter(t => t.category === categoryFilter);
        }

        const container = document.getElementById('transaction-list');
        
        if (filteredTransactions.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No matching transactions</h3>
                    <p>Try adjusting your search or filter criteria.</p>
                </div>
            `;
            return;
        }

        const transactionHTML = filteredTransactions.map(transaction => `
            <div class="transaction-item">
                <div class="transaction-details">
                    <h4>${transaction.description}</h4>
                    <p>${this.getCategoryName(transaction.category)} • ${this.formatDate(transaction.date)}</p>
                </div>
                <div style="display: flex; align-items: center;">
                    <span class="transaction-amount ${transaction.type}">
                        ${transaction.type === 'income' ? '+' : '-'}$${transaction.amount.toFixed(2)}
                    </span>
                    <button class="delete-btn" onclick="financeTracker.deleteTransaction(${transaction.id})">
                        Delete
                    </button>
                </div>
            </div>
        `).join('');

        container.innerHTML = transactionHTML;
    }

    renderBudgets() {
        const container = document.getElementById('budget-list');
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        const budgetHTML = Object.entries(this.budgets).map(([category, budgetAmount]) => {
            const spent = this.getMonthlySpending(category, currentMonth, currentYear);
            const percentage = (spent / budgetAmount) * 100;
            const remaining = budgetAmount - spent;
            const isOverBudget = spent > budgetAmount;
            
            return `
                <div class="budget-item">
                    <div class="budget-header">
                        <span class="budget-category">${this.getCategoryName(category)}</span>
                        <div class="budget-amounts">
                            <span>$${spent.toFixed(2)} / $${budgetAmount.toFixed(2)}</span>
                        </div>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill ${isOverBudget ? 'over-budget' : ''}" 
                             style="width: ${Math.min(percentage, 100)}%"></div>
                    </div>
                    <div class="budget-status ${isOverBudget ? 'over-budget' : 'under-budget'}">
                        ${isOverBudget ? 
                            `Over budget by $${Math.abs(remaining).toFixed(2)}` : 
                            `$${remaining.toFixed(2)} remaining`
                        }
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = budgetHTML;
    }

    updateDashboard() {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        // Calculate financial metrics
        const monthlyIncome = this.getMonthlyIncome(currentMonth, currentYear);
        const monthlyExpenses = this.getMonthlyExpenses(currentMonth, currentYear);
        const totalBalance = monthlyIncome - monthlyExpenses;
        const totalBudget = Object.values(this.budgets).reduce((sum, budget) => sum + budget, 0);
        const budgetRemaining = totalBudget - monthlyExpenses;

        // Update summary cards
        document.getElementById('total-balance').textContent = `$${totalBalance.toFixed(2)}`;
        document.getElementById('monthly-income').textContent = `$${monthlyIncome.toFixed(2)}`;
        document.getElementById('monthly-expenses').textContent = `$${monthlyExpenses.toFixed(2)}`;
        document.getElementById('budget-remaining').textContent = `$${budgetRemaining.toFixed(2)}`;

        // Update charts
        this.updateCategoryChart();
        this.updateTrendChart();
    }

    updateCategoryChart() {
        const ctx = document.getElementById('categoryChart').getContext('2d');
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        // Prepare data for the chart
        const categoryData = {};
        Object.keys(this.budgets).forEach(category => {
            const spent = this.getMonthlySpending(category, currentMonth, currentYear);
            if (spent > 0) {
                categoryData[category] = spent;
            }
        });

        const labels = Object.keys(categoryData).map(cat => this.getCategoryName(cat));
        const data = Object.values(categoryData);
        const colors = [
            '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
            '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
        ];

        // Destroy existing chart if it exists
        if (this.charts.categoryChart) {
            this.charts.categoryChart.destroy();
        }

        this.charts.categoryChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: colors,
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    updateTrendChart() {
        const ctx = document.getElementById('trendChart').getContext('2d');
        const months = [];
        const incomeData = [];
        const expenseData = [];

        // Get data for the last 6 months
        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            const month = date.getMonth();
            const year = date.getFullYear();
            
            months.push(date.toLocaleDateString('en-US', { month: 'short' }));
            incomeData.push(this.getMonthlyIncome(month, year));
            expenseData.push(this.getMonthlyExpenses(month, year));
        }

        // Destroy existing chart if it exists
        if (this.charts.trendChart) {
            this.charts.trendChart.destroy();
        }

        this.charts.trendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [
                    {
                        label: 'Income',
                        data: incomeData,
                        borderColor: '#27ae60',
                        backgroundColor: 'rgba(39, 174, 96, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Expenses',
                        data: expenseData,
                        borderColor: '#e74c3c',
                        backgroundColor: 'rgba(231, 76, 60, 0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toFixed(0);
                            }
                        }
                    }
                }
            }
        });
    }

    generateReport() {
        const period = document.getElementById('report-period').value;
        const reportData = this.getReportData(period);
        
        const reportHTML = `
            <div class="report-summary">
                <h3>Financial Report - ${this.getPeriodLabel(period)}</h3>
                <div class="report-grid">
                    <div class="report-item">
                        <h4>Total Income</h4>
                        <div class="report-value">$${reportData.totalIncome.toFixed(2)}</div>
                    </div>
                    <div class="report-item">
                        <h4>Total Expenses</h4>
                        <div class="report-value">$${reportData.totalExpenses.toFixed(2)}</div>
                    </div>
                    <div class="report-item">
                        <h4>Net Income</h4>
                        <div class="report-value" style="color: ${reportData.netIncome >= 0 ? '#27ae60' : '#e74c3c'}">
                            $${reportData.netIncome.toFixed(2)}
                        </div>
                    </div>
                    <div class="report-item">
                        <h4>Average Daily Spending</h4>
                        <div class="report-value">$${reportData.avgDailySpending.toFixed(2)}</div>
                    </div>
                </div>
                
                <h4 style="margin-top: 30px; margin-bottom: 15px;">Spending by Category</h4>
                <div class="report-grid">
                    ${Object.entries(reportData.categoryBreakdown).map(([category, amount]) => `
                        <div class="report-item">
                            <h4>${this.getCategoryName(category)}</h4>
                            <div class="report-value">$${amount.toFixed(2)}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        document.getElementById('report-content').innerHTML = reportHTML;
    }

    getReportData(period) {
        const now = new Date();
        let startDate, endDate;

        switch (period) {
            case 'current-month':
                startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                endDate = now;
                break;
            case 'last-month':
                startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
                endDate = new Date(now.getFullYear(), now.getMonth(), 0);
                break;
            case 'last-3-months':
                startDate = new Date(now.getFullYear(), now.getMonth() - 3, 1);
                endDate = now;
                break;
            case 'last-6-months':
                startDate = new Date(now.getFullYear(), now.getMonth() - 6, 1);
                endDate = now;
                break;
            case 'year-to-date':
                startDate = new Date(now.getFullYear(), 0, 1);
                endDate = now;
                break;
        }

        const filteredTransactions = this.transactions.filter(t => {
            const transactionDate = new Date(t.date);
            return transactionDate >= startDate && transactionDate <= endDate;
        });

        const totalIncome = filteredTransactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);

        const totalExpenses = filteredTransactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);

        const netIncome = totalIncome - totalExpenses;

        const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
        const avgDailySpending = totalExpenses / days;

        const categoryBreakdown = {};
        filteredTransactions
            .filter(t => t.type === 'expense')
            .forEach(t => {
                categoryBreakdown[t.category] = (categoryBreakdown[t.category] || 0) + t.amount;
            });

        return {
            totalIncome,
            totalExpenses,
            netIncome,
            avgDailySpending,
            categoryBreakdown
        };
    }

    // Utility functions for data calculations
    getMonthlyIncome(month, year) {
        return this.transactions
            .filter(t => {
                const date = new Date(t.date);
                return t.type === 'income' && 
                       date.getMonth() === month && 
                       date.getFullYear() === year;
            })
            .reduce((sum, t) => sum + t.amount, 0);
    }

    getMonthlyExpenses(month, year) {
        return this.transactions
            .filter(t => {
                const date = new Date(t.date);
                return t.type === 'expense' && 
                       date.getMonth() === month && 
                       date.getFullYear() === year;
            })
            .reduce((sum, t) => sum + t.amount, 0);
    }

    getMonthlySpending(category, month, year) {
        return this.transactions
            .filter(t => {
                const date = new Date(t.date);
                return t.type === 'expense' && 
                       t.category === category &&
                       date.getMonth() === month && 
                       date.getFullYear() === year;
            })
            .reduce((sum, t) => sum + t.amount, 0);
    }

    getCategoryName(category) {
        const categoryNames = {
            food: 'Food & Dining',
            transportation: 'Transportation',
            shopping: 'Shopping',
            entertainment: 'Entertainment',
            bills: 'Bills & Utilities',
            healthcare: 'Healthcare',
            education: 'Education',
            other: 'Other'
        };
        return categoryNames[category] || category;
    }

    getPeriodLabel(period) {
        const labels = {
            'current-month': 'Current Month',
            'last-month': 'Last Month',
            'last-3-months': 'Last 3 Months',
            'last-6-months': 'Last 6 Months',
            'year-to-date': 'Year to Date'
        };
        return labels[period] || period;
    }

    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    showNotification(message) {
        // Simple notification system - could be enhanced with a proper toast library
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Data persistence methods
    saveTransactions() {
        localStorage.setItem('transactions', JSON.stringify(this.transactions));
    }

    saveBudgets() {
        localStorage.setItem('budgets', JSON.stringify(this.budgets));
    }
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize the application when the DOM is loaded
let financeTracker;
document.addEventListener('DOMContentLoaded', () => {
    financeTracker = new FinanceTracker();
});