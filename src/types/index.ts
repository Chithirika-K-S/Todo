// src/types/index.ts

export type Category = "personal" | "work" | "health" | "learning" | "other";
export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: Category;
  dueDate?: string;
  parentId?: string;   // optional, for subtasks
  priority?: Priority; // optional, for task importance
  isSubtask?: boolean; // optional, for subtasks
  createdAt: string;   // ISO date string when task was created
  completedAt?: string; // 👈 optional ISO date string when task was completed
}

export interface CategoryStats {
  total: number;
  completed: number;
}

export interface DayStats {
  date: string;
  created: number;
  completed: number;
}

export interface AnalyticsData {
  totalTasks: number;
  completedTasks: number;
  avgCompletionTime: number;
  completionRate: number;
  tasksByCategory: Record<Category, CategoryStats>;
  tasksByDay: DayStats[];
}
