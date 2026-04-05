import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function ProtectedLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-panel flex w-full max-w-md flex-col items-center gap-4 px-8 py-10 text-center">
        <div className="h-14 w-14 animate-spin rounded-full border-2 border-white/10 border-t-aurora-500" />
        <div>
          <p className="font-display text-2xl font-semibold">Preparing your dashboard</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            Verifying your session and loading reminder state.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <ProtectedLoader />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
