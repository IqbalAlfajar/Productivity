import React, { useState, useEffect } from 'react';
import CalendarDashboard from './components/Calendar/CalendarDashboard';
import Login from './components/Auth/Login';
import ReportPage from './components/Report/ReportPage';
import { supabase } from './utils/supabaseClient';
import { formatDateKey } from './utils/dateUtils';

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  // Navigation State
  const [currentView, setCurrentView] = useState('calendar');
  const [currentDate, setCurrentDate] = useState(new Date());

  // Data State
  const [tasks, setTasks] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch Data when session exists
  useEffect(() => {
    if (session) {
      fetchTasks();
      fetchTransactions();
    } else {
      setTasks([]);
      setTransactions([]);
    }
  }, [session]);

  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', session.user.id); // Filter by user_id
    if (error) console.error('Error fetching tasks:', error);
    else setTasks(data || []);
  };

  const fetchTransactions = async () => {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', session.user.id); // Filter by user_id
    if (error) console.error('Error fetching transactions:', error);
    else setTransactions(data || []);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentView('calendar');
  };

  // Handlers for CalendarDashboard (Passing these down to handle data updates)
  // We need to update CalendarDashboard to accept these specific add/update/delete functions 
  // OR we can just pass setTasks/setTransactions but that handles local state only.
  // Better pattern: Define CRUD handlers here and pass them down.

  const addTask = async (text, date) => {
    const task = {
      text,
      date: formatDateKey(date),
      user_id: session.user.id,
      completed: false
    };
    const { data, error } = await supabase.from('tasks').insert([task]).select();
    if (error) console.error(error);
    else setTasks([...tasks, ...data]);
  };

  const toggleTask = async (id, currentStatus) => {
    const { error } = await supabase
      .from('tasks')
      .update({ completed: !currentStatus })
      .eq('id', id)
      .eq('user_id', session.user.id); // Ensure user owns the task

    if (error) console.error(error);
    else {
      setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    }
  };

  const deleteTask = async (id) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id).eq('user_id', session.user.id); // Ensure user owns the task
    if (error) console.error(error);
    else setTasks(tasks.filter(t => t.id !== id));
  };

  const addTransaction = async (text, amount, type, date) => {
    const transaction = {
      text,
      amount,
      type,
      date: formatDateKey(date),
      user_id: session.user.id
    };
    const { data, error } = await supabase.from('transactions').insert([transaction]).select();
    if (error) console.error(error);
    else setTransactions([...transactions, ...data]);
  };

  const deleteTransaction = async (id) => {
    const { error } = await supabase.from('transactions').delete().eq('id', id).eq('user_id', session.user.id); // Ensure user owns the transaction
    if (error) console.error(error);
    else setTransactions(transactions.filter(t => t.id !== id));
  };

  if (loading) return null; // Or a spinner

  return (
    <>
      {session ? (
        currentView === 'calendar' ? (
          <CalendarDashboard
            onLogout={handleLogout}
            tasks={tasks}
            transactions={transactions}
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            onGoToReports={() => setCurrentView('report')}
            // New Props for CRUD
            onAddTask={addTask}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            onAddTransaction={addTransaction}
            onDeleteTransaction={deleteTransaction}
          />
        ) : (
          <ReportPage
            transactions={transactions}
            currentDate={currentDate}
            onBack={() => setCurrentView('calendar')}
          />
        )
      ) : (
        <Login />
      )}
    </>
  );
}

export default App;
