'use client';
import { signOut, useSession } from 'next-auth/react';

export default function LogoutButton() {
  const { data: session } = useSession();
  
  const handleLogout = () => {
    const role = session?.user?.role;
    const callbackUrl = role === 'employer' ? '/employers/login' : '/login';
    signOut({ callbackUrl });
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-[#00a5ec] text-white px-4 py-1 rounded hover:bg-[white] hover:text-[#00a5ec] hover:border hover:border-[#0088c7]"
    >
      Logout
    </button>
  );
}
