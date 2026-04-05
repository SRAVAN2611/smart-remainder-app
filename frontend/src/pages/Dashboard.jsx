import { lazy, startTransition, Suspense, useDeferredValue, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import ConfirmationDialog from "../components/ConfirmationDialog";
import DashboardSidebar from "../components/DashboardSidebar";
import DashboardTopbar from "../components/DashboardTopbar";
import ReminderModal from "../components/ReminderModal";
import { SectionFallback } from "../components/PageFallback";
import { useAuth } from "../context/AuthContext";
import useAdminSummary from "../hooks/useAdminSummary";
import useRealtimeReminderNotifications from "../hooks/useRealtimeReminderNotifications";
import useReminders from "../hooks/useReminders";
import { buildOverviewStats, buildPriorityChart, buildTimelineChart } from "../lib/utils";
import { getApiErrorMessage } from "../services/api";

const DashboardOverviewSection = lazy(() => import("../components/dashboard/DashboardOverviewSection"));
const DashboardAnalyticsSection = lazy(() => import("../components/dashboard/DashboardAnalyticsSection"));
const ReminderBoardSection = lazy(() => import("../components/dashboard/ReminderBoardSection"));
const AdminOverviewSection = lazy(() => import("../components/dashboard/AdminOverviewSection"));

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();
  const [activeView, setActiveView] = useState("overview");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedReminder, setSelectedReminder] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [confirmState, setConfirmState] = useState({
    open: false,
    title: "",
    description: "",
    confirmLabel: "Confirm",
    confirmVariant: "danger",
    isProcessing: false,
    action: null,
  });

  const handleUnauthorized = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const {
    reminders,
    loading,
    refreshReminders,
    createReminder,
    updateReminder,
    deleteReminder,
    reorderReminders,
    upsertReminder,
  } = useReminders({
    token,
    onUnauthorized: handleUnauthorized,
  });

  const { connected: socketConnected } = useRealtimeReminderNotifications({
    token,
    onTriggeredReminder: upsertReminder,
  });

  const { summary: adminSummary, loading: adminLoading } = useAdminSummary({
    enabled: user?.role === "admin" && activeView === "admin",
  });

  useEffect(() => {
    if (!token) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      refreshReminders({ silent: true }).catch(() => {});
    }, 45000);

    return () => window.clearInterval(intervalId);
  }, [token]);

  useEffect(() => {
    if (activeView === "admin" && user?.role !== "admin") {
      setActiveView("overview");
    }
  }, [activeView, user?.role]);

  const filteredReminders = reminders.filter((reminder) => {
    const normalizedSearch = deferredSearchQuery.trim().toLowerCase();
    const matchesSearch =
      !normalizedSearch ||
      reminder.title.toLowerCase().includes(normalizedSearch) ||
      reminder.description.toLowerCase().includes(normalizedSearch);
    const matchesPriority = priorityFilter === "all" || reminder.priority === priorityFilter;
    const matchesStatus = statusFilter === "all" || reminder.status === statusFilter;
    return matchesSearch && matchesPriority && matchesStatus;
  });

  const canReorder =
    !deferredSearchQuery.trim() && priorityFilter === "all" && statusFilter === "all";

  const overviewStats = buildOverviewStats(reminders);
  const timelineData = buildTimelineChart(reminders);
  const priorityData = buildPriorityChart(reminders);
  const sortedPriorityData = [...priorityData].sort((left, right) => right.value - left.value);
  const upcomingReminders = reminders
    .filter(
      (reminder) =>
        new Date(reminder.scheduled_for).getTime() > Date.now() && reminder.status !== "completed"
    )
    .slice(0, 4);
  const triggeredReminders = reminders.filter((reminder) => reminder.status === "triggered");

  const closeModal = () => {
    setSelectedReminder(null);
    setModalOpen(false);
  };

  const openCreateModal = () => {
    setSelectedReminder(null);
    setModalOpen(true);
  };

  const openEditModal = (reminder) => {
    setSelectedReminder(reminder);
    setModalOpen(true);
  };

  const closeConfirmationDialog = () => {
    setConfirmState((currentState) => ({
      ...currentState,
      open: false,
      isProcessing: false,
      action: null,
    }));
  };

  const openConfirmationDialog = ({
    title,
    description,
    confirmLabel,
    confirmVariant,
    action,
  }) => {
    setConfirmState({
      open: true,
      title,
      description,
      confirmLabel,
      confirmVariant,
      isProcessing: false,
      action,
    });
  };

  const handleSaveReminder = async (values) => {
    setIsSaving(true);

    try {
      if (selectedReminder) {
        await updateReminder(selectedReminder.id, values);
        toast.success("Reminder updated successfully.");
      } else {
        await createReminder(values);
        toast.success("Reminder created successfully.");
      }

      closeModal();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Unable to save reminder."));
    } finally {
      setIsSaving(false);
    }
  };

  const requestDeleteReminder = (reminder) => {
    openConfirmationDialog({
      title: "Delete this reminder?",
      description: `This will permanently remove "${reminder.title}" from your workspace.`,
      confirmLabel: "Delete reminder",
      confirmVariant: "danger",
      action: async () => {
        await deleteReminder(reminder.id);
        toast.success("Reminder deleted.");
      },
    });
  };

  const requestCompleteReminder = (reminder) => {
    openConfirmationDialog({
      title: "Mark reminder as completed?",
      description: `We'll move "${reminder.title}" into the completed state immediately.`,
      confirmLabel: "Mark completed",
      confirmVariant: "primary",
      action: async () => {
        await updateReminder(reminder.id, { status: "completed" });
        toast.success(`Marked "${reminder.title}" as completed.`);
      },
    });
  };

  const handleConfirmAction = async () => {
    if (!confirmState.action) {
      return;
    }

    setConfirmState((currentState) => ({ ...currentState, isProcessing: true }));

    try {
      await confirmState.action();
      closeConfirmationDialog();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Unable to complete that action."));
      setConfirmState((currentState) => ({ ...currentState, isProcessing: false }));
    }
  };

  const handleReorder = async (reminderIds) => {
    try {
      await reorderReminders(reminderIds);
      toast.success("Reminder order saved.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Unable to reorder reminders."));
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out.");
    navigate("/", { replace: true });
  };

  return (
    <div className="relative min-h-screen overflow-hidden px-4 pb-10 pt-6 sm:px-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(circle_at_top,_rgba(25,167,255,0.18),_transparent_44%)]" />

      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row">
        <DashboardSidebar
          activeView={activeView}
          onChangeView={(view) => startTransition(() => setActiveView(view))}
          isAdmin={user?.role === "admin"}
        />

        <div className="flex-1 space-y-6">
          <DashboardTopbar
            user={user}
            onCreateReminder={openCreateModal}
            onLogout={handleLogout}
            triggeredCount={overviewStats.triggered}
            socketConnected={socketConnected}
          />

          {activeView === "overview"
            ? loading
              ? <SectionFallback cards={4} />
              : (
                <Suspense fallback={<SectionFallback cards={4} />}>
                  <DashboardOverviewSection
                    overviewStats={overviewStats}
                    timelineData={timelineData}
                    priorityData={priorityData}
                    upcomingReminders={upcomingReminders}
                    triggeredReminders={triggeredReminders}
                    onEditReminder={openEditModal}
                    onCompleteReminder={requestCompleteReminder}
                  />
                </Suspense>
                )
            : null}

          {activeView === "reminders" ? (
            <Suspense fallback={<SectionFallback cards={6} />}>
              <ReminderBoardSection
                loading={loading}
                reminders={filteredReminders}
                searchQuery={searchQuery}
                onSearchChange={(value) => startTransition(() => setSearchQuery(value))}
                priorityFilter={priorityFilter}
                onPriorityFilterChange={setPriorityFilter}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                onOpenCreate={openCreateModal}
                onEdit={openEditModal}
                onDelete={requestDeleteReminder}
                onComplete={requestCompleteReminder}
                onReorder={handleReorder}
                canReorder={canReorder}
              />
            </Suspense>
          ) : null}

          {activeView === "analytics"
            ? loading
              ? <SectionFallback cards={3} />
              : (
                <Suspense fallback={<SectionFallback cards={3} />}>
                  <DashboardAnalyticsSection
                    timelineData={timelineData}
                    sortedPriorityData={sortedPriorityData}
                    overviewStats={overviewStats}
                    upcomingReminders={upcomingReminders}
                  />
                </Suspense>
                )
            : null}

          {activeView === "admin" && user?.role === "admin" ? (
            <Suspense fallback={<SectionFallback cards={4} />}>
              <AdminOverviewSection summary={adminSummary} loading={adminLoading} />
            </Suspense>
          ) : null}
        </div>
      </div>

      <ReminderModal
        open={modalOpen}
        onClose={closeModal}
        onSubmit={handleSaveReminder}
        initialValues={selectedReminder}
        isSaving={isSaving}
      />

      <ConfirmationDialog
        open={confirmState.open}
        title={confirmState.title}
        description={confirmState.description}
        confirmLabel={confirmState.confirmLabel}
        confirmVariant={confirmState.confirmVariant}
        isProcessing={confirmState.isProcessing}
        onClose={closeConfirmationDialog}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}
