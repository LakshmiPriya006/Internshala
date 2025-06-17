'use client';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import Link from "next/link";

export default function LoginPage() {
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await signIn('credentials', {
            redirect: false,
            email: formData.email,
            password: formData.password,
            role: 'user',
            callbackUrl: '/jobs',
        });

        if (res?.ok) {
            window.location.href = res.url as string;
        }
    };

    return (
        <div>
            <header className="flex items-center justify-between px-6 py-4 shadow-sm">
                {/* Logo */}
                <Link href="/">
                    <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749620678/Screenshot_2025-06-11_111328_nw28ad.png" className="h-[50px]" />
                </Link>
                {/* Actions */}
                <div className="flex items-center space-x-4">
                    <Link href="/">
                        <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                            Home
                        </button>
                    </Link>
                    <Link href="/employers/register">
                    <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                        Register
                    </button>
                    </Link>
                </div>
            </header>
            <div className="flex items-center justify-center mt-16">
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md space-y-4 shadow-[0_4px_20px_#b3d9f8] border-t-4 border-[#00a5ec]">
                    <label>Email Id</label>
                    <input name="email" placeholder="john@example.com" onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full border p-3 rounded m-1 border-gray-200 text-[15px]" />
                    <label>Password</label>
                    <input name="password" placeholder="Must be at least 6 characters" type="password" onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="w-full border p-3 rounded m-1 border-gray-200 text-[15px]" />
                    <button type="submit" className="w-full bg-[#00a5ec] text-white py-3 rounded hover:bg-blue-700 transition mt-2 m-1">Login</button>
                    <p className="text-center text-md m-2">Already registered? <Link href="/register" className="text-[#00a5ec] hover:underline">Register</Link></p>
                </form>
            </div>
        </div>
    );
}
