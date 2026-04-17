import { useState } from 'react';
import { Plus, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input, Select } from '../ui/Primitives';
import type { Priority, Category, Task } from '../types';
interface AddTaskProps {
  onAdd: (title: string, priority: Priority, category: Category, dueDate?: string) => Task;
  onAIBreakdown: (parentTask: Task, subtitles: string[]) => void;
}
const CATEGORIES: Category[] = ['personal', 'work', 'health', 'learning', 'other'];
const PRIORITIES: Priority[] = ['low', 'medium', 'high'];
export function AddTask({ onAdd, onAIBreakdown }: AddTaskProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('personal');
  const [dueDate, setDueDate] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd(title.trim(), priority, category, dueDate || undefined);
    setTitle('');
    setDueDate('');
    setExpanded(false);
  };
  const handleAIBreakdown = async () => {
    if (!title.trim()) return;
    setAiLoading(true);
    setAiError('');
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: 'You are a productivity assistant. Break down a task into 3-6 clear, actionable subtasks. Respond ONLY with a JSON array of strings, no other text or markdown. Example: ["Research options", "Compare prices", "Make decision"]',
          messages: [{ role: 'user', content: `Break down this task into subtasks: "${title}"` }],
        }),
      });
      const data = await response.json();
      const text = data.content?.[0]?.text ?? '[]';
      const subtasks: string[] = JSON.parse(text);
      if (!Array.isArray(subtasks) || subtasks.length === 0) throw new Error('Invalid response');
      const parentTask = onAdd(title.trim(), priority, category, dueDate || undefined);
      onAIBreakdown(parentTask, subtasks);
      setTitle('');
      setDueDate('');
      setExpanded(false);
    } catch {
      setAiError('AI breakdown failed. Try again.');
    } finally {
      setAiLoading(false);
    }
  };
  return (
    <div className="border border-border rounded-lg bg-card p-4 space-y-3">
      <div className="flex gap-2">
        <Input
          placeholder="Add a task…"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          className="flex-1"
        />
        <Button onClick={handleAdd} size="icon" disabled={!title.trim()}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      {expanded && (
        <div className="space-y-3 pt-1 animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="flex gap-2 flex-wrap">
            <Select
              value={priority}
              onChange={e => setPriority(e.target.value as Priority)}
              className="w-28"
            >
              {PRIORITIES.map(p => (
                <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
              ))}
            </Select>
            <Select
              value={category}
              onChange={e => setCategory(e.target.value as Category)}
              className="w-32"
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </Select>
            <Input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="w-36"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleAIBreakdown}
              disabled={!title.trim() || aiLoading}
              className="gap-1.5 text-xs"
            >
              {aiLoading ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <Sparkles className="h-3 w-3" />
              )}
              AI breakdown
            </Button>
            {aiError && <span className="text-xs text-destructive">{aiError}</span>}
            <span className="text-xs text-muted-foreground ml-auto">
              Press Enter to add quickly
            </span>
          </div>
        </div>
      )}
    </div>
  );
}