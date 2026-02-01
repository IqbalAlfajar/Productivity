import React, { useState } from 'react';
import { Plus, Trash2, TrendingUp, TrendingDown, Check, Circle } from 'lucide-react';
import { formatDateDisplay } from '../../utils/dateUtils';

const DayColumn = ({
    date,
    tasks,
    transactions,
    onAddTask,
    onToggleTask,
    onDeleteTask,
    onAddTransaction,
    onDeleteTransaction
}) => {
    const [taskInput, setTaskInput] = useState('');
    const [transDesc, setTransDesc] = useState('');
    const [transAmount, setTransAmount] = useState('');

    const isToday = new Date().toDateString() === date.toDateString();

    // Task Handlers
    const handleAddTask = (e) => {
        e.preventDefault();
        if (!taskInput.trim()) return;
        onAddTask(taskInput);
        setTaskInput('');
    };

    // Finance Handlers
    const handleAddTransaction = (type) => {
        if (!transDesc.trim() || !transAmount) return;
        onAddTransaction(transDesc, parseFloat(transAmount), type);
        setTransDesc('');
        setTransAmount('');
    };

    const dailyBalance = transactions.reduce((acc, t) =>
        t.type === 'income' ? acc + t.amount : acc - t.amount, 0
    );

    return (
        <div className={`glass-panel ${isToday ? 'today-highlight' : ''}`}
            style={{
                minWidth: '280px',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: isToday ? '1px solid var(--primary)' : '1px solid var(--glass-border)'
            }}
        >
            {/* Header */}
            <div style={{
                padding: '1rem',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: isToday ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                borderTopLeftRadius: 'var(--radius)',
                borderTopRightRadius: 'var(--radius)'
            }}>
                <h3 style={{ textAlign: 'center', color: isToday ? 'var(--primary)' : 'var(--text-color)' }}>
                    {formatDateDisplay(date)}
                </h3>

                {/* Daily Net Summary */}
                <div style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '0.5rem', color: dailyBalance >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                    {dailyBalance >= 0 ? '+' : ''}${dailyBalance.toLocaleString()}
                </div>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1rem', gap: '1.5rem', overflowY: 'auto' }}>

                {/* --- To-Do Section --- */}
                <div>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        TASKS <span style={{ fontSize: '0.8em' }}>{tasks.filter(t => t.completed).length}/{tasks.length}</span>
                    </h4>

                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: '0.75rem' }}>
                        {tasks.map(task => (
                            <li key={task.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <div
                                    onClick={() => onToggleTask(task.id)}
                                    style={{ cursor: 'pointer', color: task.completed ? 'var(--success)' : 'var(--text-muted)' }}
                                >
                                    {task.completed ? <Check size={16} /> : <Circle size={16} />}
                                </div>
                                <span style={{
                                    flex: 1,
                                    fontSize: '0.9rem',
                                    textDecoration: task.completed ? 'line-through' : 'none',
                                    color: task.completed ? 'var(--text-muted)' : 'var(--text-color)'
                                }}>
                                    {task.text}
                                </span>
                                <button
                                    onClick={() => onDeleteTask(task.id)}
                                    className="btn-icon"
                                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', opacity: 0.5, cursor: 'pointer', padding: 0 }}
                                >
                                    <Trash2 size={14} />
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Add Task Input */}
                    <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem' }}>
                        <input
                            className="input-field"
                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                            placeholder="+ Add task"
                            value={taskInput}
                            onChange={(e) => setTaskInput(e.target.value)}
                        />
                    </form>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.05)', margin: 0 }} />

                {/* --- Finance Section --- */}
                <div>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>FINANCE</h4>

                    <div style={{ marginBottom: '0.75rem' }}>
                        {transactions.map(t => (
                            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>{t.text}</span>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <span style={{ color: t.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                                        {t.type === 'income' ? '+' : '-'}${t.amount}
                                    </span>
                                    <button
                                        onClick={() => onDeleteTransaction(t.id)}
                                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', opacity: 0.5, cursor: 'pointer', padding: 0 }}
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Add Transaction Mini-Form */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <input
                            className="input-field"
                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                            placeholder="Item..."
                            value={transDesc}
                            onChange={(e) => setTransDesc(e.target.value)}
                        />
                        <div style={{ display: 'flex', gap: '0.3rem' }}>
                            <input
                                type="number"
                                className="input-field"
                                style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', flex: 1 }}
                                placeholder="$"
                                value={transAmount}
                                onChange={(e) => setTransAmount(e.target.value)}
                            />
                            <button type="button" onClick={() => handleAddTransaction('income')} style={{ background: 'var(--success)', border: 'none', borderRadius: '8px', width: '30px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><TrendingUp size={14} /></button>
                            <button type="button" onClick={() => handleAddTransaction('expense')} style={{ background: 'var(--danger)', border: 'none', borderRadius: '8px', width: '30px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><TrendingDown size={14} /></button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DayColumn;
