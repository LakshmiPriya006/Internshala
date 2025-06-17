"use client";

import { useState } from "react";
import Link from "next/link";

const ProfileDropdown = ({ session }: { session: any }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <div
        className="w-8 h-8 flex items-center justify-center bg-[#00a5ec] text-white rounded-full cursor-pointer"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {session.user?.email?.charAt(0).toUpperCase() || 'U'}
      </div>

      {open && (
        <div
          className="absolute right-0 mt-2 w-40 bg-white border border-[#00a5ec] rounded shadow-lg z-50"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <Link href="/profile">
            <div className="px-4 py-2 text-[#00a5ec] hover:bg-[#00a5ec] hover:text-[white] cursor-pointer">My Profile</div>
          </Link>
          <Link href="/my-applications">
            <div className="px-4 py-2 text-[#00a5ec] hover:bg-[#00a5ec] hover:text-[white] cursor-pointer">My Applications</div>
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
