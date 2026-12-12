import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type Role = "admin" | "teacher" | "student" | "guardian";
type Profile = { full_name: string; email: string; audience: "kids" | "adults" | null } | null;

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAccount = useCallback(async (nextSession: Session | null) => {
    setSession(nextSession);
    if (!nextSession?.user) {
      setProfile(null);
      setRoles([]);
      setLoading(false);
      return;
    }
    const [{ data: nextProfile }, { data: nextRoles }] = await Promise.all([
      supabase
        .from("profiles")
        .select("full_name,email,audience")
        .eq("id", nextSession.user.id)
        .maybeSingle(),
      supabase.from("user_roles").select("role").eq("user_id", nextSession.user.id),
    ]);
    setProfile(nextProfile);
    setRoles((nextRoles ?? []).map((row) => row.role));
    setLoading(false);
  }, []);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => loadAccount(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setTimeout(() => void loadAccount(nextSession), 0);
    });
    return () => data.subscription.unsubscribe();
  }, [loadAccount]);

  return useMemo(
    () => ({
      session,
      profile,
      roles,
      loading,
      isAuthenticated: Boolean(session),
      isAdmin: roles.includes("admin"),
      isTeacher: roles.includes("teacher"),
      isStudent: roles.includes("student"),
      isGuardian: roles.includes("guardian"),
      signOut: async () => {
        await supabase.auth.signOut();
      },
      refresh: () => loadAccount(session),
    }),
    [session, profile, roles, loading, loadAccount],
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  return children;
}
