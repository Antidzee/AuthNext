import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="w-full border-b border-black/10 dark:border-white/10 bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/40">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">MyApp</Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          {user ? (
            <>
              <Link href="/dashboard" className="hover:underline">Dashboard</Link>
              <Link href="/profile" className="hover:underline">Profile</Link>
              <button onClick={logout} className="rounded-md bg-foreground text-background px-3 py-1 hover:opacity-90">Sign out</button>
            </>
          ) : (
            <Link href="/login" className="rounded-md bg-foreground text-background px-3 py-1 hover:opacity-90">Login</Link>
          )}
        </div>
      </nav>
    </header>
  );
}


