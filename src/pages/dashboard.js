import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  return (
    <ProtectedRoute>
      <div className="max-w-3xl mx-auto mt-20 p-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-3">Welcome, {user?.name} ({user?.email})</p>
        <div className="mt-4">
          <button onClick={logout} className="rounded-md bg-foreground text-background px-3 py-2">Sign out</button>
        </div>
      </div>
    </ProtectedRoute>
  );
}


