import React from 'react';
import { Trash2, Check, Circle } from 'lucide-react';
import Button from '../UI/Button';

const TodoItem = ({ task, onToggle, onDelete }) => {
    return (
        <div
            className="glass-panel"
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem',
                marginBottom: '0.75rem',
                backgroundColor: 'rgba(30, 41, 59, 0.4)' // slightly lighter/different utility
            }}
        >
            <div
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', flex: 1 }}
                onClick={() => onToggle(task.id)}
            >
                <div style={{ color: task.completed ? 'var(--success)' : 'var(--text-muted)' }}>
                    {task.completed ? <Check size={20} /> : <Circle size={20} />}
                </div>
                <span
                    style={{
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? 'var(--text-muted)' : 'var(--text-color)',
                        opacity: task.completed ? 0.7 : 1,
                        transition: 'all 0.2s'
                    }}
                >
                    {task.text}
                </span>
            </div>

            <Button
                variant="danger"
                icon
                onClick={() => onDelete(task.id)}
                aria-label="Delete task"
            >
                <Trash2 size={16} />
            </Button>
        </div>
    );
};

export default TodoItem;
