import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FilterType } from '@/types/todo';

interface TodoFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  stats: {
    total: number;
    active: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

export const TodoFilters = ({
  currentFilter,
  onFilterChange,
  stats,
  onClearCompleted,
}: TodoFiltersProps) => {
  const filters: { key: FilterType; label: string; count?: number }[] = [
    { key: 'all', label: 'All', count: stats.total },
    { key: 'active', label: 'Active', count: stats.active },
    { key: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6 p-4 bg-muted/50 rounded-lg">
      <div className="flex flex-wrap gap-2">
        {filters.map(({ key, label, count }) => (
          <Button
            key={key}
            variant={currentFilter === key ? 'default' : 'outline'}
            size="sm"
            onClick={() => onFilterChange(key)}
            className="flex items-center gap-2"
          >
            {label}
            <Badge variant="secondary" className="ml-1">
              {count}
            </Badge>
          </Button>
        ))}
      </div>
      
      {stats.completed > 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={onClearCompleted}
          className="text-destructive hover:text-destructive"
        >
          Clear Completed
        </Button>
      )}
    </div>
  );
};