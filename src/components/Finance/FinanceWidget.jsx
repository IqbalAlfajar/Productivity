import React, { useState, useEffect } from 'react';
import Card from '../UI/Card';
import Input from '../UI/Input';
import Button from '../UI/Button';
import { TrendingUp, TrendingDown, DollarSign, Trash2, Plus } from 'lucide-react';

const FinanceWidget = () => {
    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem('productivity_finance');
        return saved ? JSON.parse(saved) : [
            { id: 1, text: 'Salary', amount: 5000, type: 'income' },
            { id: 2, text: 'Groceries', amount: 150, type: 'expense' }
        ];
    });

    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');

    useEffect(() => {
        localStorage.setItem('productivity_finance', JSON.stringify(transactions));
    }, [transactions]);

    const addTransaction = (type) => {
        if (!text.trim() || !amount) return;

        const newTransaction = {
            id: Date.now(),
            text,
            amount: parseFloat(amount),
            type
        };

        setTransactions([newTransaction, ...transactions]);
        setText('');
        setAmount('');
    };

    const deleteTransaction = (id) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    // Calculations
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    const balance = income - expense;

    return (
        <Card className="animate-fade-in">
            <div style={{ marginBottom: '1.5rem' }}>
                <h2>Finance Tracker</h2>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Your financial overview</p>
            </div>

            {/* Balance Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center', background: 'rgba(99, 102, 241, 0.2)' }}>
                    <h4 style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Balance</h4>
                    <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>${balance.toLocaleString()}</span>
                </div>
                <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center', background: 'rgba(16, 185, 129, 0.2)' }}>
                    <h4 style={{ color: 'var(--success)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Income</h4>
                    <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--success)' }}>+${income.toLocaleString()}</span>
                </div>
                <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center', background: 'rgba(239, 68, 68, 0.2)' }}>
                    <h4 style={{ color: 'var(--danger)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Expense</h4>
                    <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--danger)' }}>-${expense.toLocaleString()}</span>
                </div>
            </div>

            {/* Add Form */}
            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ marginBottom: '1rem' }}>Add New Transaction</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <Input
                        placeholder="Description..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <Input
                        type="number"
                        placeholder="Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Button
                        style={{ flex: 1, backgroundColor: 'var(--success)', border: 'none' }}
                        onClick={() => addTransaction('income')}
                    >
                        <TrendingUp size={18} style={{ marginRight: '0.5rem' }} /> Income
                    </Button>
                    <Button
                        style={{ flex: 1, backgroundColor: 'var(--danger)', border: 'none' }}
                        onClick={() => addTransaction('expense')}
                    >
                        <TrendingDown size={18} style={{ marginRight: '0.5rem' }} /> Expense
                    </Button>
                </div>
            </div>

            {/* History */}
            <h4 style={{ marginBottom: '1rem' }}>History</h4>
            <div style={{ maxHeight: '300px', overflowY: 'auto', paddingRight: '4px' }}>
                {transactions.length > 0 ? (
                    transactions.map(t => (
                        <div
                            key={t.id}
                            className="glass-panel"
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '0.75rem 1rem',
                                marginBottom: '0.5rem',
                                backgroundColor: 'rgba(30, 41, 59, 0.4)',
                                borderLeft: `4px solid ${t.type === 'income' ? 'var(--success)' : 'var(--danger)'}`
                            }}
                        >
                            <div>
                                <p style={{ fontWeight: '500', marginBottom: '0.2rem' }}>{t.text}</p>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    {new Date(t.id).toLocaleDateString()}
                                </span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{
                                    fontWeight: 'bold',
                                    color: t.type === 'income' ? 'var(--success)' : 'var(--danger)'
                                }}>
                                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                                </span>
                                <button
                                    onClick={() => deleteTransaction(t.id)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--text-muted)',
                                        cursor: 'pointer',
                                        opacity: 0.6
                                    }}
                                    className="hover-trigger"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem' }}>No transactions yet.</p>
                )}
            </div>
        </Card>
    );
};

export default FinanceWidget;
