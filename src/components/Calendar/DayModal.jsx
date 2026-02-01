import React, { useState } from 'react';
import { X, Plus, Trash2, TrendingUp, TrendingDown, Check, Circle } from 'lucide-react';
import Button from '../UI/Button';
import { formatDateDisplay } from '../../utils/dateUtils';

const DayModal = ({
    date,
    tasks,
    transactions,
    onClose,
    onAddTask,
    onToggleTask,
    onDeleteTask,
    onAddTransaction,
    onDeleteTransaction
}) => {
    const [taskInput, setTaskInput] = useState('');
    const [transDesc, setTransDesc] = useState('');
    const [transAmount, setTransAmount] = useState('');

    const handleAddTask = (e) => {
        e.preventDefault();
        if (!taskInput.trim()) return;
        onAddTask(taskInput);
        setTaskInput('');
    };

    const handleAddTransaction = (type) => {
        if (!transDesc.trim() || !transAmount) return;
        onAddTransaction(transDesc, parseFloat(transAmount), type);
        setTransDesc('');
        setTransAmount('');
    };

    const dailyBalance = transactions.reduce((acc, t) =>
        t.type === 'income' ? acc + t.amount : acc - t.amount, 0
    );

    const formatIDR = (amount) => {
        return 'Rp ' + amount.toLocaleString('id-ID');
    };

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)'
        }}>
            <div className="glass-panel" style={{ width: '90%', maxWidth: '500px', maxHeight: '85vh', display: 'flex', flexDirection: 'column', position: 'relative', background: '#1e293b' }}>

                {/* Header */}
                <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>{formatDateDisplay(date)}</h2>
                        <span style={{ color: dailyBalance >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: 'bold' }}>
                            Daily Net: {dailyBalance >= 0 ? '+' : ''}{formatIDR(dailyBalance)}
                        </span>
                    </div>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-color)', cursor: 'pointer' }}>
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>

                    {/* To-Do Section */}
                    <section style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>Tasks</h3>

                        <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {tasks.map(task => (
                                <div key={task.id} className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: 'rgba(255,255,255,0.03)' }}>
                                    <div onClick={() => onToggleTask(task.id)} style={{ cursor: 'pointer', color: task.completed ? 'var(--success)' : 'var(--text-muted)' }}>
                                        {task.completed ? <Check size={20} /> : <Circle size={20} />}
                                    </div>
                                    <span style={{
                                        flex: 1,
                                        textDecoration: task.completed ? 'line-through' : 'none',
                                        color: task.completed ? 'var(--text-muted)' : 'var(--text-color)'
                                    }}>
                                        {task.text}
                                    </span>
                                    <button onClick={() => onDeleteTask(task.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', opacity: 0.6 }}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                            {tasks.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>No tasks for today.</p>}
                        </div>

                        <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                className="input-field"
                                placeholder="Add a new task..."
                                value={taskInput}
                                autoFocus
                                onChange={(e) => setTaskInput(e.target.value)}
                            />
                            <Button type="submit" icon><Plus size={20} /></Button>
                        </form>
                    </section>

                    {/* Finance Section */}
                    <section>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>Transactions</h3>

                        <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {transactions.map(t => (
                                <div key={t.id} className="glass-panel" style={{
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                    padding: '0.75rem', background: 'rgba(255,255,255,0.03)',
                                    borderLeft: `4px solid ${t.type === 'income' ? 'var(--success)' : 'var(--danger)'}`
                                }}>
                                    <span style={{ fontWeight: '500' }}>{t.text}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <span style={{ color: t.type === 'income' ? 'var(--success)' : 'var(--danger)', fontWeight: 'bold' }}>
                                            {t.type === 'income' ? '+' : '-'}{formatIDR(t.amount)}
                                        </span>
                                        <button onClick={() => onDeleteTransaction(t.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', opacity: 0.6 }}>
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {transactions.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>No transactions recorded.</p>}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <input
                                className="input-field"
                                placeholder="Description (e.g. Lunch)"
                                value={transDesc}
                                onChange={(e) => setTransDesc(e.target.value)}
                            />
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                    type="number"
                                    className="input-field"
                                    placeholder="Amount"
                                    value={transAmount}
                                    onChange={(e) => setTransAmount(e.target.value)}
                                />
                                <Button variant="success" onClick={() => handleAddTransaction('income')}>
                                    <TrendingUp size={18} /> Inc
                                </Button>
                                <Button variant="danger" onClick={() => handleAddTransaction('expense')}>
                                    <TrendingDown size={18} /> Exp
                                </Button>
                            </div>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
};

export default DayModal;
