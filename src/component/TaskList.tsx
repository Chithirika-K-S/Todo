import { useState } from 'react';
import type { Task, Category, Priority } from '../types';
import { TaskItem } from './TaskItem';
import { Select } from '../ui/Primitives';
import { Button } from '../ui/Button';
import { cn } from '../lib/utils';


interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onClearCompleted: () => void;
}

type Filter = 'all' | 'active' | 'completed';

export function TaskList({ tasks, onToggle, onDelete, onClearCompleted }: TaskListProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');

  const parentTasks = tasks.filter(t => !t.isSubtask);
  const subtasks = tasks.filter(t => t.isSubtask);

  const filteredParents = parentTasks.filter(t => {
    if (filter === 'active' && t.completed) return false;
    if (filter === 'completed' && !t.completed) return false;
    if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
    return true;
  });

  const completedCount = parentTasks.filter(t => t.completed).length;

  const filters: Filter[] = ['all', 'active', 'completed'];

  return (
    <div className="space-y-3">
      {/* Filter bar */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex rounded-lg border border-border p-0.5 gap-0.5">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1 rounded-md text-xs font-medium transition-colors capitalize',
                filter === f
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <Select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value as Category | 'all')}
          className="w-28 h-7 text-xs"
        >
          <option value="all">All categories</option>
          {(['personal', 'work', 'health', 'learning', 'other'] as Category[]).map(c => (
            <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
          ))}
        </Select>
        <Select
          value={priorityFilter}
          onChange={e => setPriorityFilter(e.target.value as Priority | 'all')}
          className="w-24 h-7 text-xs"
        >
          <option value="all">All priorities</option>
          {(['high', 'medium', 'low'] as Priority[]).map(p => (
            <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
          ))}
        </Select>
        {completedCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearCompleted}
            className="ml-auto text-xs text-muted-foreground h-7"
          >
            Clear {completedCount} completed
          </Button>
        )}
      </div>

      {/* Tasks */}
      <div className="space-y-0.5">
        {filteredParents.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground text-sm">
            {filter === 'completed' ? 'No completed tasks yet.' : 'No tasks here. Add one above!'}
          </div>
        ) : (
          filteredParents.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              subtasks={subtasks.filter(s => s.parentId === task.id)}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

// Hey buddy 