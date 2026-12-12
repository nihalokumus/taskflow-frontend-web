import React from 'react';
import type { Status, Task } from '../Interfaces/Task';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Status) => void;
}

const priorityBadges = {
  low: 'bg-slate-100 text-slate-700',
  medium: 'bg-amber-100 text-amber-800',
  high: 'bg-rose-100 text-rose-800',
};

const priorityLabels = {
  low: 'Düşük Öncelik',
  medium: 'Orta Öncelik',
  high: 'Yüksek Öncelik',
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <span
            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
              priorityBadges[task.priority]
            }`}
          >
            {priorityLabels[task.priority]}
          </span>
          <span className="text-xs text-slate-400">
            {new Date(task.createdAt).toLocaleDateString('tr-TR')}
          </span>
        </div>

        <h3
          className={`text-base font-bold text-slate-800 ${
            task.status === 'completed' ? 'line-through text-slate-400' : ''
          }`}
        >
          {task.title}
        </h3>

        {task.description && (
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {task.description}
          </p>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center uppercase">
            {task.assignee.charAt(0)}
          </div>
          <span className="text-xs font-medium text-slate-700">{task.assignee}</span>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value as Status)}
            className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 bg-slate-50 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="pending">Bekliyor</option>
            <option value="in-progress">Devam Ediyor</option>
            <option value="completed">Tamamlandı</option>
          </select>

          <button
            onClick={() => onEdit(task)}
            className="text-xs font-semibold text-indigo-600 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg transition cursor-pointer"
          >
            Düzenle
          </button>

          <button
            onClick={() => onDelete(task.id)}
            className="text-xs font-semibold text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition cursor-pointer"
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  );
};