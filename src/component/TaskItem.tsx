import { useState } from 'react';
import { Trash2, ChevronDown, ChevronRight, Calendar } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Primitives';
import type { Task } from '../types';
import { cn } from '../lib/utils';
interface TaskItemProps {
  task: Task;
  subtasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}
export function TaskItem({ task, subtasks, onToggle, onDelete }: TaskItemProps) {
  const [expanded, setExpanded] = useState(true);
  const completedSubtasks = subtasks.filter(s => s.completed).length;
  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();
  return (
    <div className="group">
      <div
        className={cn(
          'flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-secondary/50',
          task.completed && 'opacity-50'
        )}
      >
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          className={cn(
            'mt-0.5 h-4 w-4 shrink-0 rounded-sm border transition-colors',
            task.completed
              ? 'bg-primary border-primary'
              : 'border-border hover:border-primary/60'
          )}
          aria-label="Toggle task"
        >
          {task.completed && (
            <svg viewBox="0 0 10 10" className="h-full w-full p-0.5 text-primary-foreground" fill="none">
              <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={cn('text-sm', task.completed && 'line-through text-muted-foreground')}>
              {task.title}
            </span>
            <Badge variant={task.priority as any} className="text-[10px] px-1.5 py-0">
              {task.priority}
            </Badge>
            <Badge variant={task.category as any} className="text-[10px] px-1.5 py-0">
              {task.category}
            </Badge>
          </div>
          <div className="flex items-center gap-3 mt-0.5">
            {task.dueDate && (
              <span className={cn('flex items-center gap-1 text-[11px]', isOverdue ? 'text-destructive' : 'text-muted-foreground')}>
                <Calendar className="h-2.5 w-2.5" />
                {new Date(task.dueDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                {isOverdue && ' · overdue'}
              </span>
            )}
            {subtasks.length > 0 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-0.5 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
              >
                {expanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                {completedSubtasks}/{subtasks.length} subtasks
              </button>
            )}
          </div>
        </div>
        {/* Actions */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(task.id)}
          className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
      {/* Subtasks */}
      {subtasks.length > 0 && expanded && (
        <div className="ml-7 border-l border-border pl-3 mt-0.5 space-y-0.5">
          {subtasks.map(sub => (
            <div
              key={sub.id}
              className={cn(
                'flex items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-secondary/50 group/sub transition-colors',
                sub.completed && 'opacity-50'
              )}
            >
              <button
                onClick={() => onToggle(sub.id)}
                className={cn(
                  'h-3.5 w-3.5 shrink-0 rounded-sm border transition-colors',
                  sub.completed ? 'bg-primary border-primary' : 'border-border hover:border-primary/60'
                )}
              >
                {sub.completed && (
                  <svg viewBox="0 0 10 10" className="h-full w-full p-0.5 text-primary-foreground" fill="none">
                    <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <span className={cn('text-xs flex-1', sub.completed && 'line-through text-muted-foreground')}>
                {sub.title}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(sub.id)}
                className="h-6 w-6 opacity-0 group-hover/sub:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}