import { TodoForm } from './TodoForm';
import { TodoFilters } from './TodoFilters';
import { TodoItem } from './TodoItem';
import { useTodos } from '@/hooks/useTodos';
import { CheckCircle } from 'lucide-react';

export const TodoApp = () => {
  const {
    todos,
    filter,
    stats,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    setFilter,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CheckCircle className="h-8 w-8 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Todo List
            </h1>
          </div>
          <p className="text-muted-foreground">
            Stay organized and get things done
          </p>
        </div>

        {/* Todo Form */}
        <TodoForm onAddTodo={addTodo} />

        {/* Filters */}
        <TodoFilters
          currentFilter={filter}
          onFilterChange={setFilter}
          stats={stats}
          onClearCompleted={clearCompleted}
        />

        {/* Todo List */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">
                {filter === 'all' 
                  ? 'No tasks yet'
                  : filter === 'active'
                  ? 'No active tasks'
                  : 'No completed tasks'
                }
              </h3>
              <p className="text-sm text-muted-foreground">
                {filter === 'all' 
                  ? 'Add a new task to get started!'
                  : filter === 'active'
                  ? 'All tasks are completed!'
                  : 'Complete some tasks to see them here.'
                }
              </p>
            </div>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>

        {/* Footer Stats */}
        {stats.total > 0 && (
          <div className="mt-8 text-center text-sm text-muted-foreground">
            Total: {stats.total} • Active: {stats.active} • Completed: {stats.completed}
          </div>
        )}
      </div>
    </div>
  );
};