import React from 'react';

const CalendarCell = ({ date, tasks = [], transactions = [], onClick, isCurrentMonth }) => {
    const isToday = new Date().toDateString() === date.toDateString();

    const dailyIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const dailyExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const dailyBalance = dailyIncome - dailyExpense;

    const incompleteTasks = tasks.filter(t => !t.completed).length;

    return (
        <div
            onClick={onClick}
            className={`glass-panel ${isToday ? 'today-highlight' : ''}`}
            style={{
                minHeight: '100px',
                padding: '0.5rem',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                opacity: isCurrentMonth ? 1 : 0.4, // Fade out days from other months
                background: isToday ? 'rgba(99, 102, 241, 0.15)' : 'rgba(30, 41, 59, 0.4)',
                border: isToday ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.05)',
                transition: 'transform 0.1s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                <span style={{ fontWeight: 'bold', fontSize: '0.9rem', color: isToday ? 'var(--primary)' : 'inherit' }}>
                    {date.getDate()}
                </span>
                {incompleteTasks > 0 && (
                    <span style={{
                        fontSize: '0.7rem', background: 'var(--primary)', color: 'white',
                        width: '18px', height: '18px', borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        {incompleteTasks}
                    </span>
                )}
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '2px' }}>
                {dailyBalance !== 0 && (
                    <div style={{
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        color: dailyBalance > 0 ? 'var(--success)' : 'var(--danger)',
                        background: 'rgba(0,0,0,0.2)',
                        padding: '2px 4px',
                        borderRadius: '4px',
                        textAlign: 'center'
                    }}>
                        {dailyBalance > 0 ? '+' : ''}Rp {dailyBalance.toLocaleString('id-ID')}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CalendarCell;
