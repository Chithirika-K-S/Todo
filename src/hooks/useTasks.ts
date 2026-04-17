import { useLocalStorage } from './useLocalStorage';
import type { Task, Priority, Category } from '../types';

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('clarity-tasks', []);

  const addTask = (
    title: string,
    priority: Priority = 'medium',
    category: Category = 'personal',
    dueDate?: string,
    parentId?: string
  ) => {
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: new Date().toISOString(),
      parentId,
      isSubtask: !!parentId,
    };
    setTasks(prev => [task, ...prev]);
    return task;
  };

  const addSubtasks = (parentId: string, titles: string[], category: Category, priority: Priority) => {
    const subtasks: Task[] = titles.map(title => ({
      id: crypto.randomUUID(),
      title,
      completed: false,
      priority,
      category,
      createdAt: new Date().toISOString(),
      parentId,
      isSubtask: true,
    }));
    setTasks(prev => [...prev, ...subtasks]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : undefined }
          : t
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id && t.parentId !== id));
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...updates } : t)));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !t.completed));
  };

  return { tasks, addTask, addSubtasks, toggleTask, deleteTask, updateTask, clearCompleted };
}