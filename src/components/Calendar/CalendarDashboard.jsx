import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, LogOut, PieChart } from 'lucide-react';
import CalendarCell from './CalendarCell';
import DayModal from './DayModal';
import { getMonthGrid, formatMonthYear, formatDateKey } from '../../utils/dateUtils';
import Button from '../UI/Button';

const CalendarDashboard = ({
    onLogout,
    tasks,
    transactions,
    currentDate,
    setCurrentDate,
    onGoToReports,
    onAddTask,
    onToggleTask,
    onDeleteTask,
    onAddTransaction,
    onDeleteTransaction
}) => {
    // Navigation State
    // currentDate is now a prop
    const [selectedDate, setSelectedDate] = useState(null); // For Modal

    // Data State & Persistence lifted to App.jsx

    // Derived Values
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const monthGrid = getMonthGrid(year, month);

    const totalBalance = transactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);

    // Handlers
    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
    const goToToday = () => setCurrentDate(new Date());

    // CRUD functions now use the async handlers passed from App.jsx
    // We wrap them to include the selectedDate since App.jsx expects the date for creation

    const handleAddTask = (text) => {
        if (!selectedDate) return;
        onAddTask(text, selectedDate);
    };

    const handleAddTransaction = (text, amount, type) => {
        if (!selectedDate) return;
        onAddTransaction(text, amount, type, selectedDate);
    };

    return (
        <div className="container animate-fade-in" style={{ height: '100vh', display: 'flex', flexDirection: 'column', maxWidth: '100%' }}>

            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <h1 style={{ fontSize: '2rem', margin: 0 }}>{formatMonthYear(currentDate)}</h1>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Button icon onClick={prevMonth}><ChevronLeft size={20} /></Button>
                        <Button onClick={goToToday} style={{ padding: '0.75rem 1rem' }}>Today</Button>
                        <Button icon onClick={nextMonth}><ChevronRight size={20} /></Button>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div className="glass-panel" style={{ padding: '0.5rem 1.5rem' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Net Worth</span>
                        <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: totalBalance >= 0 ? 'var(--success)' : 'var(--text-color)' }}>
                            Rp {totalBalance.toLocaleString('id-ID')}
                        </div>
                    </div>

                    <Button onClick={onGoToReports} style={{ height: '100%', gap: '0.5rem' }}>
                        <PieChart size={20} />
                        Reports
                    </Button>

                    <Button variant="danger" icon onClick={onLogout} style={{ height: '100%' }}>
                        <LogOut size={20} />
                    </Button>
                </div>
            </header>

            {/* Days of Week Header */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', marginBottom: '0.5rem', textAlign: 'center' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} style={{ fontWeight: '600', color: 'var(--text-muted)' }}>{day}</div>
                ))}
            </div>

            {/* Month Grid */}
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gridTemplateRows: 'repeat(6, 1fr)', gap: '0.5rem' }}>
                {monthGrid.map((date, idx) => {
                    const dateKey = formatDateKey(date);
                    const dayTasks = tasks.filter(t => t.date === dateKey);
                    const dayTrans = transactions.filter(t => t.date === dateKey);
                    const isCurrentMonth = date.getMonth() === month;

                    return (
                        <CalendarCell
                            key={idx}
                            date={date}
                            tasks={dayTasks}
                            transactions={dayTrans}
                            isCurrentMonth={isCurrentMonth}
                            onClick={() => setSelectedDate(date)}
                        />
                    );
                })}
            </div>

            {/* Modal - only if selectedDate is set */}
            {selectedDate && (
                <DayModal
                    date={selectedDate}
                    tasks={tasks.filter(t => t.date === formatDateKey(selectedDate))}
                    transactions={transactions.filter(t => t.date === formatDateKey(selectedDate))}
                    onClose={() => setSelectedDate(null)}
                    onAddTask={handleAddTask}
                    onToggleTask={onToggleTask}
                    onDeleteTask={onDeleteTask}
                    onAddTransaction={handleAddTransaction}
                    onDeleteTransaction={onDeleteTransaction}
                />
            )}

        </div>
    );
};

export default CalendarDashboard;
