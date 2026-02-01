import React, { useState, useEffect } from 'react';
import CalendarDashboard from './components/Calendar/CalendarDashboard';
import Login from './components/Auth/Login';
import ReportPage from './components/Report/ReportPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Navigation State (Lifted)
  const [currentView, setCurrentView] = useState('calendar'); // 'calendar' or 'report'
  const [currentDate, setCurrentDate] = useState(new Date()); // Shared date context

  // Data State (Lifted)
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('productivity_tasks_v2');
    return saved ? JSON.parse(saved) : [];
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('productivity_finance_v2');
    return saved ? JSON.parse(saved) : [];
  });

  // Persistence
  useEffect(() => {
    localStorage.setItem('productivity_tasks_v2', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('productivity_finance_v2', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    // Check session storage on load
    const loggedIn = sessionStorage.getItem('productivity_auth') === 'true';
    if (loggedIn) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = () => {
    sessionStorage.setItem('productivity_auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('productivity_auth');
    setIsAuthenticated(false);
    // Reset view on logout
    setCurrentView('calendar');
  };

  if (loading) return null; // Or a spinner

  return (
    <>
      {isAuthenticated ? (
        currentView === 'calendar' ? (
          <CalendarDashboard
            onLogout={handleLogout}
            tasks={tasks}
            setTasks={setTasks}
            transactions={transactions}
            setTransactions={setTransactions}
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            onGoToReports={() => setCurrentView('report')}
          />
        ) : (
          <ReportPage
            transactions={transactions}
            currentDate={currentDate}
            onBack={() => setCurrentView('calendar')}
          />
        )
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </>
  );
}

export default App;
