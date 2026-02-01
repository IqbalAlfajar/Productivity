import React, { useState, useEffect } from 'react';
import Card from '../UI/Card';
import Input from '../UI/Input';
import Button from '../UI/Button';
import TodoItem from './TodoItem';
import { Plus } from 'lucide-react';

const TodoList = () => {
    // Load initial state from localStorage
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('productivity_tasks');
        return saved ? JSON.parse(saved) : [
            { id: 1, text: 'Welcome to your Productivity Hub', completed: false },
            { id: 2, text: 'Add your first task', completed: true }
        ];
    });

    const [inputValue, setInputValue] = useState('');

    // Save to localStorage whenever tasks change
    useEffect(() => {
        localStorage.setItem('productivity_tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const newTask = {
            id: Date.now(),
            text: inputValue,
            completed: false
        };

        setTasks([newTask, ...tasks]);
        setInputValue('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <Card className="animate-fade-in">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h2>My Activity</h2>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {tasks.filter(t => t.completed).length}/{tasks.length} Completed
                </span>
            </div>

            <form onSubmit={addTask} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <Input
                    placeholder="What needs to be done?"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <Button type="submit" icon>
                    <Plus size={20} />
                </Button>
            </form>

            <div style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '4px' }}>
                {tasks.length > 0 ? (
                    tasks.map(task => (
                        <TodoItem
                            key={task.id}
                            task={task}
                            onToggle={toggleTask}
                            onDelete={deleteTask}
                        />
                    ))
                ) : (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                        No active tasks. Time to relax!
                    </p>
                )}
            </div>
        </Card>
    );
};

export default TodoList;
