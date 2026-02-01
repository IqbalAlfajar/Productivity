import React from 'react';
import TodoList from '../TodoList/TodoList';
import FinanceWidget from '../Finance/FinanceWidget';

const Dashboard = () => {
    return (
        <div className="container animate-fade-in">
            <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{
                    fontSize: '2.5rem',
                    marginBottom: '0.5rem',
                    background: 'linear-gradient(to right, #818cf8, #34d399)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Personal Hub
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage your day and your money in one place.</p>
            </header>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '2rem',
                alignItems: 'start'
            }}>
                <TodoList />
                <FinanceWidget />
            </div>
        </div>
    );
};

export default Dashboard;
