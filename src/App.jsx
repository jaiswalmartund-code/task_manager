import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Check, X, Calendar, Sparkles } from 'lucide-react';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('premium-tasks');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });
  
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    localStorage.setItem('premium-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const newTaskObj = { id: crypto.randomUUID(), text: newTask.trim(), completed: false };
    setTasks([newTaskObj, ...tasks]);
    setNewTask('');
  };

  const handleDelete = (id) => setTasks(tasks.filter(t => t.id !== id));
  const toggleComplete = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const startEdit = (task) => { setEditingId(task.id); setEditText(task.text); };
  const saveEdit = () => {
    if (!editText.trim()) return cancelEdit();
    setTasks(tasks.map(t => t.id === editingId ? { ...t, text: editText.trim() } : t));
    setEditingId(null); setEditText('');
  };
  const cancelEdit = () => { setEditingId(null); setEditText(''); };

  const pendingCount = tasks.filter(t => !t.completed).length;
  
  const dateOptions = { weekday: 'long', month: 'long', day: 'numeric' };
  const today = new Date().toLocaleDateString('en-US', dateOptions);

  return (
    <div className="min-h-screen bg-[#09090b] text-gray-100 flex items-center justify-center p-4 md:p-8 font-sans selection:bg-indigo-500/30 relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Application Container */}
      <div className="w-full max-w-3xl bg-[#121214]/80 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] border border-white/10 overflow-hidden flex flex-col relative z-10">
        
        {/* Header Section */}
        <div className="p-8 md:p-10 border-b border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-indigo-400 mb-2 font-medium tracking-wide text-sm uppercase">
                <Calendar size={16} />
                {today}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                My Workspace
              </h1>
              <p className="text-gray-400 mt-3 flex items-center gap-2 text-lg">
                <Sparkles size={18} className="text-fuchsia-400" />
                {pendingCount === 0 
                  ? "You're all caught up for today!" 
                  : `You have ${pendingCount} pending task${pendingCount > 1 ? 's' : ''} to crush.`}
              </p>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-10 bg-black/20 flex-1">
          {/* Add Task Form */}
          <form onSubmit={handleAdd} className="mb-10 relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Plus size={22} className="text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
            </div>
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="What's your next big objective?"
              className="w-full pl-14 pr-24 py-4 bg-white/5 border border-white/10 text-gray-100 rounded-2xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-300 placeholder-gray-500 text-lg"
            />
            <button
              type="submit"
              disabled={!newTask.trim()}
              className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-all duration-300 shadow-[0_0_15px_rgba(79,70,229,0.3)] font-medium text-lg tracking-wide"
            >
              Add
            </button>
          </form>

          {/* Task List */}
          <div className="space-y-4">
            {tasks.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center justify-center bg-white/[0.02] rounded-3xl border border-dashed border-white/10">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Check size={32} className="text-gray-500" />
                </div>
                <p className="text-gray-400 text-xl font-medium">Your workspace is clear.</p>
                <p className="text-gray-500 text-md mt-2">Add a task above to get started.</p>
              </div>
            ) : (
              tasks.map(task => (
                <div
                  key={task.id}
                  className={`group flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 shadow-sm transition-all duration-300 hover:bg-white/10 hover:border-white/10 hover:-translate-y-0.5 ${
                    task.completed ? 'opacity-50' : ''
                  }`}
                >
                  {editingId === task.id ? (
                    <div className="flex-1 flex items-center gap-3">
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit();
                          if (e.key === 'Escape') cancelEdit();
                        }}
                        autoFocus
                        className="flex-1 px-4 py-3 bg-black/30 text-gray-100 border border-indigo-500/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-lg"
                      />
                      <button onClick={saveEdit} className="p-3 bg-green-500/20 text-green-400 hover:bg-green-500/30 rounded-xl transition-colors">
                        <Check size={20} />
                      </button>
                      <button onClick={cancelEdit} className="p-3 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-xl transition-colors">
                        <X size={20} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-4 flex-1 overflow-hidden cursor-pointer" onClick={() => toggleComplete(task.id)}>
                        <div
                          className={`flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            task.completed 
                              ? 'bg-gradient-to-br from-indigo-500 to-fuchsia-500 border-transparent shadow-[0_0_15px_rgba(99,102,241,0.4)]' 
                              : 'border-gray-500 group-hover:border-indigo-400 bg-transparent'
                          }`}
                        >
                          {task.completed && <Check size={16} className="text-white" strokeWidth={3} />}
                        </div>
                        <span className={`truncate text-lg transition-all duration-300 ${
                          task.completed ? 'line-through text-gray-500' : 'text-gray-200'
                        }`}>
                          {task.text}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-4">
                        <button
                          onClick={(e) => { e.stopPropagation(); startEdit(task); }}
                          className="p-2.5 text-gray-400 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-xl transition-all"
                          aria-label="Edit Task"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDelete(task.id); }}
                          className="p-2.5 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                          aria-label="Delete Task"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
