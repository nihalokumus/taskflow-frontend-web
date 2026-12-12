import React, { useState, useEffect } from 'react';
import type { Status, Task } from '../Interfaces/Task';
import { StatsHeader } from '../Components/StatsHeader';
import { TaskForm } from '../Components/TaskForm';
import { TaskCard } from '../Components/TaskCard';

const STORAGE_KEY = 'taskflow_web_tasks_v1';

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Frontend Arayüz Tasarımı ve Tailwind Kurulumu',
    description: 'React bileşen mimarisinin oluşturulması ve responsive tasarımın uygulanması.',
    priority: 'high',
    status: 'completed',
    assignee: 'Nihal',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'LocalStorage CRUD İşlemlerinin Bağlanması',
    description: 'Ekleme, listeleme, güncelleme ve silme işlemlerinin kalıcı hale getirilmesi.',
    priority: 'medium',
    status: 'in-progress',
    assignee: 'Nihal',
    createdAt: new Date().toISOString(),
  },
];

export const DashboardPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // EKLEME & GÜNCELLEME
  const handleSaveTask = (
    taskData: Omit<Task, 'id' | 'createdAt'>,
    editingId?: string
  ) => {
    if (editingId) {
      setTasks((prev) =>
        prev.map((t) => (t.id === editingId ? { ...t, ...taskData } : t))
      );
      setEditingTask(null);
    } else {
      const newTask: Task = {
        ...taskData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    }
  };

  // DURUM GÜNCELLEME
  const handleStatusChange = (id: string, status: Status) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  // SİLME
  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask?.id === id) setEditingTask(null);
  };

  // FİLTRELEME & ARAMA
  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      filterStatus === 'all' || task.status === filterStatus;
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.assignee.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <StatsHeader tasks={tasks} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sol Kolon: Form */}
          <div className="lg:col-span-1">
            <TaskForm
              onSave={handleSaveTask}
              editingTask={editingTask}
              onCancelEdit={() => setEditingTask(null)}
            />
          </div>

          {/* Sağ Kolon: Filtreleme ve Liste */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Görev veya kişi ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">Tüm Durumlar</option>
                <option value="pending">Bekleyenler</option>
                <option value="in-progress">Devam Edenler</option>
                <option value="completed">Tamamlananlar</option>
              </select>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500 text-sm">
                Kriterlere uygun görev bulunamadı. Sol panelden yeni görev ekleyebilirsiniz.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={setEditingTask}
                    onDelete={handleDeleteTask}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};