'use client';

import { signOut, useSession } from 'next-auth/react';
import { LogOut } from 'lucide-react';

interface LogoutButtonProps {
  variant?: 'default' | 'minimal';
  className?: string;
}

export default function LogoutButton({ variant = 'default', className = '' }: LogoutButtonProps) {
  const { data: session } = useSession();
  
  const handleLogout = async () => {
    try {
      // Determine the correct redirect URL based on user role
      const callbackUrl = session?.user?.role === 'employer' ? '/employers/login' : '/login';
      
      await signOut({ 
        callbackUrl,
        redirect: true 
      });
    } catch (error) {
      console.error('Logout error:', error);
      // Fallback to manual redirect if signOut fails
      window.location.href = '/login';
    }
  };

  if (variant === 'minimal') {
    return (
      <button
        onClick={handleLogout}
        className={`px-4 py-1 rounded transition-colors ${className}`}
      >
        Logout
      </button>
    );
  }

  return (
    <button
      onClick={handleLogout}
      className={`flex items-center gap-2 bg-[#00a5ec] text-white px-4 py-1 rounded hover:bg-white hover:text-[#00a5ec] hover:border hover:border-[#0088c7] transition-colors ${className}`}
    >
      <LogOut className="w-4 h-4" />
      <span>Logout</span>
    </button>
  );
}