import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { useAnalytics } from '../hooks/useAnalytics';
import type { Task, Category } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Primitives';

// Define a type for category stats
interface CategoryStats {
  total: number;
  completed: number;
}

interface AnalyticsProps {
  tasks: Task[];
}

const CATEGORY_COLORS: Record<Category, string> = {
  personal: '#9333ea',
  work: '#2563eb',
  health: '#16a34a',
  learning: '#ea580c',
  other: '#6b7280',
};

export function Analytics({ tasks }: AnalyticsProps) {
  const data = useAnalytics(tasks);

  return (
    <div className="space-y-4">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Total tasks</p>
            <p className="text-2xl font-medium">{data.totalTasks}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Completed</p>
            <p className="text-2xl font-medium">{data.completedTasks}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Avg. completion</p>
            <p className="text-2xl font-medium">{data.avgCompletionTime}h</p>
          </CardContent>
        </Card>
      </div>

      {/* Completion ring + category breakdown */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Completion rate</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-4">
            <div className="relative flex items-center justify-center">
              <svg width="80" height="80" className="-rotate-90">
                <circle cx="40" cy="40" r="28" fill="none" stroke="hsl(var(--border))" strokeWidth="6" />
                <circle
                  cx="40" cy="40" r="28" fill="none"
                  stroke="hsl(var(--primary))" strokeWidth="6"
                  strokeDasharray={`${(data.completionRate / 100) * 2 * Math.PI * 28} ${2 * Math.PI * 28}`}
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
              </svg>
              <span className="absolute text-lg font-medium">{data.completionRate}%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">By category</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {(
              Object.entries(data.tasksByCategory) as [Category, CategoryStats][]
            )
              .filter(([, v]) => v.total > 0)
              .map(([cat, v]) => (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="capitalize text-muted-foreground">{cat}</span>
                    <span className="font-medium">{v.completed}/{v.total}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${v.total > 0 ? (v.completed / v.total) * 100 : 0}%`,
                        backgroundColor: CATEGORY_COLORS[cat],
                      }}
                    />
                  </div>
                </div>
              ))}
            {Object.values(data.tasksByCategory as Record<Category, CategoryStats>)
  .every((v) => v.total === 0) && (
    <p className="text-xs text-muted-foreground text-center py-2">No tasks yet</p>
)}
          </CardContent>
        </Card>
      </div>

      {/* 7-day chart */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Last 7 days</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={data.tasksByDay} barGap={2}>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
              <YAxis hide allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
                cursor={{ fill: 'hsl(var(--secondary))' }}
              />
              <Bar dataKey="created" name="Created" fill="hsl(var(--secondary))" radius={[3, 3, 0, 0]} />
              <Bar dataKey="completed" name="Completed" fill="hsl(var(--primary))" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 justify-center mt-1">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-sm bg-secondary inline-block border border-border" />
              Created
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-sm bg-primary inline-block" />
              Completed
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
