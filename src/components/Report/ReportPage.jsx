import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ArrowLeft } from 'lucide-react';
import Button from '../UI/Button';
import Card from '../UI/Card';
import { formatMonthYear } from '../../utils/dateUtils';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const ReportPage = ({ transactions, currentDate, onBack }) => {

    // Filter transactions for the current month
    const currentMonthData = transactions.filter(t => {
        const tDate = new Date(t.date); // Assumes t.date is YYYY-MM-DD or parseable
        return tDate.getMonth() === currentDate.getMonth() &&
            tDate.getFullYear() === currentDate.getFullYear();
    });

    // Process data for charts
    const processData = (type) => {
        const filtered = currentMonthData.filter(t => t.type === type);
        const grouped = filtered.reduce((acc, t) => {
            const key = t.text; // Group by description
            if (!acc[key]) acc[key] = 0;
            acc[key] += t.amount;
            return acc;
        }, {});

        return Object.keys(grouped).map(key => ({
            name: key,
            value: grouped[key]
        })).sort((a, b) => b.value - a.value); // Sort desc
    };

    const incomeData = processData('income');
    const expenseData = processData('expense');

    const totalIncome = incomeData.reduce((acc, d) => acc + d.value, 0);
    const totalExpense = expenseData.reduce((acc, d) => acc + d.value, 0);
    const netSavings = totalIncome - totalExpense;

    const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
        const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

        return (
            <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        );
    };

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
                <Button icon onClick={onBack} style={{ marginRight: '1rem' }}>
                    <ArrowLeft size={24} />
                </Button>
                <div>
                    <h1 style={{ fontSize: '2rem' }}>Monthly Report</h1>
                    <p style={{ color: 'var(--text-muted)' }}>{formatMonthYear(currentDate)}</p>
                </div>
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', background: 'rgba(16, 185, 129, 0.1)' }}>
                    <h3 style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>Total Income</h3>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Rp {totalIncome.toLocaleString('id-ID')}</span>
                </div>
                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', background: 'rgba(239, 68, 68, 0.1)' }}>
                    <h3 style={{ color: 'var(--danger)', marginBottom: '0.5rem' }}>Total Expense</h3>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Rp {totalExpense.toLocaleString('id-ID')}</span>
                </div>
                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', background: 'rgba(99, 102, 241, 0.1)' }}>
                    <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Net Savings</h3>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Rp {netSavings.toLocaleString('id-ID')}</span>
                </div>
            </div>

            {/* Charts Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>

                {/* Income Chart */}
                <Card>
                    <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Income Sources</h3>
                    {incomeData.length > 0 ? (
                        <div style={{ height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={incomeData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                        label={renderCustomizedLabel}
                                    >
                                        {incomeData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No income data for this month.</p>
                    )}
                </Card>

                {/* Expense Chart */}
                <Card>
                    <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Expense Breakdown</h3>
                    {expenseData.length > 0 ? (
                        <div style={{ height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={expenseData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                        label={renderCustomizedLabel}
                                    >
                                        {expenseData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No expense data for this month.</p>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default ReportPage;
