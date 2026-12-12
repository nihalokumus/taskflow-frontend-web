import React, { useState, useEffect } from 'react';
import type { Priority, Status, Task } from '../Interfaces/Task';

interface TaskFormProps {
  onSave: (taskData: Omit<Task, 'id' | 'createdAt'>, editingId?: string) => void;
  editingTask: Task | null;
  onCancelEdit: () => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  onSave,
  editingTask,
  onCancelEdit,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [status, setStatus] = useState<Status>('pending');
  const [assignee, setAssignee] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
      setStatus(editingTask.status);
      setAssignee(editingTask.assignee);
    } else {
      resetForm();
    }
  }, [editingTask]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setStatus('pending');
    setAssignee('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !assignee.trim()) return;

    onSave(
      {
        title: title.trim(),
        description: description.trim(),
        priority,
        status,
        assignee: assignee.trim(),
      },
      editingTask?.id
    );

    if (!editingTask) resetForm();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
    >
      <h2 className="text-lg font-bold text-slate-800 mb-4">
        {editingTask ? 'Görevi Güncelle' : 'Yeni Görev Oluştur'}
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Görev Başlığı *
          </label>
          <input
            type="text"
            required
            placeholder="Örn: REST API Entegrasyonu"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Açıklama
          </label>
          <textarea
            rows={3}
            placeholder="Görev detaylarını yazın..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Sorumlu Kişi *
          </label>
          <input
            type="text"
            required
            placeholder="Örn: Nihal"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Öncelik
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="low">Düşük</option>
              <option value="medium">Orta</option>
              <option value="high">Yüksek</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Durum
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="pending">Bekliyor</option>
              <option value="in-progress">Devam Ediyor</option>
              <option value="completed">Tamamlandı</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition cursor-pointer"
          >
            {editingTask ? 'Değişiklikleri Kaydet' : 'Görev Ekle'}
          </button>

          {editingTask && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 text-sm font-medium cursor-pointer"
            >
              İptal
            </button>
          )}
        </div>
      </div>
    </form>
  );
};