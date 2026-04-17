import { useMemo } from 'react';
import type { Task, AnalyticsData, Category } from '../types';

export function useAnalytics(tasks: Task[]): AnalyticsData {
  return useMemo(() => {
    const nonSubtasks = tasks.filter(t => !t.isSubtask);
    const completed = nonSubtasks.filter(t => t.completed);
    const totalTasks = nonSubtasks.length;
    const completedTasks = completed.length;

    const tasksByCategory = (['personal', 'work', 'health', 'learning', 'other'] as Category[]).reduce(
      (acc, cat) => {
        const catTasks = nonSubtasks.filter(t => t.category === cat);
        acc[cat] = {
          total: catTasks.length,
          completed: catTasks.filter(t => t.completed).length,
        };
        return acc;
      },
      {} as Record<Category, { total: number; completed: number }>
    );

    // Last 7 days
    const tasksByDay = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const dateStr = d.toISOString().split('T')[0];
      return {
        date: d.toLocaleDateString('en-US', { weekday: 'short' }),
        completed: nonSubtasks.filter(t => t.completedAt?.startsWith(dateStr)).length,
        created: nonSubtasks.filter(t => t.createdAt.startsWith(dateStr)).length,
      };
    });

    const completionTimes = completed
      .filter(t => t.completedAt)
      .map(t => new Date(t.completedAt!).getTime() - new Date(t.createdAt).getTime());
    const avgCompletionTime =
      completionTimes.length > 0
        ? completionTimes.reduce((a, b) => a + b, 0) / completionTimes.length / (1000 * 60 * 60)
        : 0;

    return {
      totalTasks,
      completedTasks,
      completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
      tasksByCategory,
      tasksByDay,
      avgCompletionTime: Math.round(avgCompletionTime),
    };
  }, [tasks]);
}
