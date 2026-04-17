import { useState } from 'react';
import { CheckSquare, BarChart2 } from 'lucide-react';
import { useTasks } from './hooks/useTasks';
import { AddTask } from './component/AddTask';
import { TaskList } from './component/TaskList';
import { Analytics } from './component/Analytics';
import type { Task, Priority, Category } from './types';
import { cn } from './lib/utils';

type Tab = 'tasks' | 'analytics';

export default function App() {
  const { tasks, addTask, addSubtasks, toggleTask, deleteTask, clearCompleted } = useTasks();
  const [tab, setTab] = useState<Tab>('tasks');

  const handleAdd = (title: string, priority: Priority, category: Category, dueDate?: string) => {
    return addTask(title, priority, category, dueDate);
  };

  const handleAIBreakdown = (parentTask: Task, subtitles: string[]) => {
    addSubtasks(parentTask.id, subtitles, parentTask.category, parentTask.priority || 'medium');
  };

  const activeTasks = tasks.filter(t => !t.isSubtask && !t.completed).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-1">
            <h1 className="text-xl font-medium tracking-tight">Clarity</h1>
            <span className="text-sm text-muted-foreground font-mono">
              {activeTasks} remaining
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="flex border-b border-border mb-6">
          {([
            { id: 'tasks', label: 'Tasks', icon: CheckSquare },
            { id: 'analytics', label: 'Analytics', icon: BarChart2 },
          ] as { id: Tab; label: string; icon: React.ElementType }[]).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id as Tab)}
              className={cn(
                'flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors',
                tab === id
                  ? 'border-foreground text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {tab === 'tasks' ? (
          <div className="space-y-4">
            <AddTask onAdd={handleAdd} onAIBreakdown={handleAIBreakdown} />
            <TaskList
              tasks={tasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onClearCompleted={clearCompleted}
            />
          </div>
        ) : (
          <Analytics tasks={tasks} />
        )}
      </div>
    </div>
  );
}