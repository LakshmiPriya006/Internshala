// components/ProtectedRoute.tsx
'use client';

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Extend the Session type to include 'role' in user
declare module "next-auth" {
  interface User {
    role?: string;
  }
  interface Session {
    user?: User;
  }
}

type ProtectedRouteProps = {
  children: React.ReactNode;
  requiredRole?: string; // 'employer' | 'user' | etc.
};

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    const loginPath = requiredRole === 'employer' ? '/employers/login' : '/login';

    if (status === "unauthenticated") {
      router.push(loginPath);
    } else if (
      status === "authenticated" &&
      requiredRole &&
      session?.user?.role !== requiredRole
    ) {
      router.push('/unauthorized');
    }
  }, [status, session, requiredRole, router]);

  if (status === "loading") return <p>Loading...</p>;

  return <>{children}</>;
}
