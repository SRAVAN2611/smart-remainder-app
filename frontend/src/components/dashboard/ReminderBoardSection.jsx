import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import { GripVertical, Search } from "lucide-react";

import EmptyState from "../EmptyState";
import LoadingSkeleton from "../LoadingSkeleton";
import ReminderCard from "../ReminderCard";

function reorderItems(items, startIndex, endIndex) {
  const nextItems = [...items];
  const [removed] = nextItems.splice(startIndex, 1);
  nextItems.splice(endIndex, 0, removed);
  return nextItems;
}

export default function ReminderBoardSection({
  loading,
  reminders,
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityFilterChange,
  statusFilter,
  onStatusFilterChange,
  onOpenCreate,
  onEdit,
  onDelete,
  onComplete,
  onReorder,
  canReorder,
}) {
  const hasActiveFilters =
    Boolean(searchQuery.trim()) || priorityFilter !== "all" || statusFilter !== "all";

  const handleDragEnd = (result) => {
    if (!result.destination || !canReorder) {
      return;
    }

    const nextReminders = reorderItems(reminders, result.source.index, result.destination.index);
    onReorder(nextReminders.map((reminder) => reminder.id));
  };

  return (
    <div className="space-y-6">
      <section className="glass-panel p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Manage reminders</p>
            <h2 className="mt-2 text-2xl font-semibold">Search, filter, and reorder your reminder list</h2>
          </div>
          <button type="button" onClick={onOpenCreate} className="btn-primary text-sm">
            Create reminder
          </button>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto_auto]">
          <label className="flex items-center gap-3 rounded-[22px] border border-white/15 bg-white/60 px-4 py-3 dark:bg-white/5">
            <Search size={18} className="text-slate-400" />
            <input
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by title or description"
              className="w-full bg-transparent outline-none"
            />
          </label>
          <select value={priorityFilter} onChange={(event) => onPriorityFilterChange(event.target.value)} className="input-field">
            <option value="all">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <select value={statusFilter} onChange={(event) => onStatusFilterChange(event.target.value)} className="input-field">
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="triggered">Triggered</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="mt-5 rounded-[20px] border border-white/12 bg-white/50 px-4 py-3 text-sm text-slate-500 dark:bg-white/5 dark:text-slate-300">
          {canReorder
            ? "Drag reminders by the handle to persist a custom order."
            : "Clear search and filters to enable drag-and-drop ordering without ambiguous list positions."}
        </div>
      </section>

      {loading ? (
        <LoadingSkeleton cards={6} />
      ) : reminders.length ? (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="reminders">
            {(droppableProvided) => (
              <section
                ref={droppableProvided.innerRef}
                {...droppableProvided.droppableProps}
                className="grid gap-5 xl:grid-cols-2"
              >
                {reminders.map((reminder, index) => (
                  <Draggable key={reminder.id} draggableId={reminder.id} index={index} isDragDisabled={!canReorder}>
                    {(draggableProvided, snapshot) => (
                      <div
                        ref={draggableProvided.innerRef}
                        {...draggableProvided.draggableProps}
                        className={snapshot.isDragging ? "rotate-[0.5deg]" : ""}
                      >
                        <ReminderCard
                          reminder={reminder}
                          onEdit={onEdit}
                          onDelete={onDelete}
                          onComplete={onComplete}
                          dragHandleProps={draggableProvided.dragHandleProps}
                          isDragEnabled={canReorder}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {droppableProvided.placeholder}
              </section>
            )}
          </Droppable>
        </DragDropContext>
      ) : (
        <EmptyState
          icon={GripVertical}
          title={hasActiveFilters ? "No reminders match your current view" : "Your reminder board is empty"}
          description={
            hasActiveFilters
              ? "Reset the filters or search terms to bring matching reminders back into focus."
              : "Create your first reminder to start building a timeline you can drag, track, and complete."
          }
          actionLabel="Add reminder"
          onAction={onOpenCreate}
        />
      )}
    </div>
  );
}
