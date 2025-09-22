import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  return (
    <ProtectedRoute>
      <div className="max-w-3xl mx-auto mt-20 p-6">
        <h1 className="text-2xl font-semibold">Profile</h1>
        <pre className="mt-4 bg-black/5 dark:bg-white/10 p-4 rounded-md overflow-auto">
{JSON.stringify(user, null, 2)}
        </pre>
      </div>
    </ProtectedRoute>
  );
}


