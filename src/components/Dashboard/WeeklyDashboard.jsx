import React, { useState, useEffect } from 'react';
import DayColumn from './DayColumn';
import { getWeekDates, formatDateKey } from '../../utils/dateUtils';

const WeeklyDashboard = () => {
    const weekDates = getWeekDates();

    // -- State Initialization --
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('productivity_tasks_v2');
        return saved ? JSON.parse(saved) : [];
    });

    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem('productivity_finance_v2');
        return saved ? JSON.parse(saved) : [];
    });

    // -- Persistence --
    useEffect(() => {
        localStorage.setItem('productivity_tasks_v2', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('productivity_finance_v2', JSON.stringify(transactions));
    }, [transactions]);

    // -- Handlers --

    const addTask = (date, text) => {
        const newTask = {
            id: Date.now(),
            text,
            completed: false,
            date: formatDateKey(date)
        };
        setTasks([...tasks, newTask]);
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const addTransaction = (date, text, amount, type) => {
        const newTrans = {
            id: Date.now(),
            text,
            amount,
            type,
            date: formatDateKey(date)
        };
        setTransactions([...transactions, newTrans]);
    };

    const deleteTransaction = (id) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    // -- Global Calculations --
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const totalBalance = totalIncome - totalExpense;

    return (
        <div className="container animate-fade-in" style={{ maxWidth: '100%', padding: '2rem', height: '100vh', display: 'flex', flexDirection: 'column' }}>

            {/* Top Header */}
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{
                        fontSize: '2rem',
                        background: 'linear-gradient(to right, #818cf8, #34d399)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '0.5rem'
                    }}>
                        Weekly Focus
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>Monday - Sunday Overview</p>
                </div>

                {/* Global Stats Pill */}
                <div className="glass-panel" style={{ padding: '0.75rem 1.5rem', display: 'flex', gap: '2rem' }}>
                    <div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Total Balance</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>${totalBalance.toLocaleString()}</span>
                    </div>
                    <div style={{ paddingLeft: '2rem', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Expenses</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--danger)' }}>${totalExpense.toLocaleString()}</span>
                    </div>
                </div>
            </header>

            {/* Grid Container */}
            <div style={{ flex: 1, overflowX: 'auto', paddingBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', height: '100%', minWidth: 'min-content' }}>
                    {weekDates.map((date) => {
                        const dateKey = formatDateKey(date);
                        const dayTasks = tasks.filter(t => t.date === dateKey);
                        const dayTrans = transactions.filter(t => t.date === dateKey);

                        return (
                            <DayColumn
                                key={dateKey}
                                date={date}
                                tasks={dayTasks}
                                transactions={dayTrans}
                                onAddTask={(text) => addTask(date, text)}
                                onToggleTask={toggleTask}
                                onDeleteTask={deleteTask}
                                onAddTransaction={(text, amt, type) => addTransaction(date, text, amt, type)}
                                onDeleteTransaction={deleteTransaction}
                            />
                        );
                    })}
                </div>
            </div>

        </div>
    );
};

export default WeeklyDashboard;
