'use client';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import Link from "next/link";

export default function LoginPage() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({ email: '', password: '', general: '' });
    const [isLoading, setIsLoading] = useState(false);

    const validateForm = () => {
        const newErrors = { email: '', password: '', general: '' };
        
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        
        if (!formData.password.trim()) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        
        setErrors(newErrors);
        return !newErrors.email && !newErrors.password;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        setIsLoading(true);
        setErrors({ email: '', password: '', general: '' });
        
        try {
            const res = await signIn('credentials', {
                redirect: false,
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
                role: 'user',
                callbackUrl: '/jobs',
            });

            if (res?.error) {
                setErrors({ ...errors, general: 'Invalid email or password. Please try again.' });
            } else if (res?.ok) {
                localStorage.removeItem('formData'); // Clear any stored form data
                window.location.href = '/jobs';
            }
        } catch (error) {
            setErrors({ ...errors, general: 'Something went wrong. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <header className="flex items-center justify-between px-6 py-4 shadow-sm">
                {/* Logo */}
                <Link href="/">
                    <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749620678/Screenshot_2025-06-11_111328_nw28ad.png" alt="Internshala Logo" className="h-[50px]" />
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
                    {errors.general && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{errors.general}</div>}
                    
                    <div>
                        <label className="block text-sm font-medium mb-1">Email Id</label>
                        <input 
                            name="email" 
                            type="email"
                            placeholder="john@example.com" 
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                            className={`w-full border p-3 rounded m-1 text-[15px] ${errors.email ? 'border-red-300' : 'border-gray-200'}`}
                            disabled={isLoading}
                        />
                        {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input 
                            name="password" 
                            placeholder="Must be at least 6 characters" 
                            type="password" 
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
                            className={`w-full border p-3 rounded m-1 text-[15px] ${errors.password ? 'border-red-300' : 'border-gray-200'}`}
                            disabled={isLoading}
                        />
                        {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full bg-[#00a5ec] text-white py-3 rounded hover:bg-blue-700 transition mt-2 m-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Signing in...' : 'Login'}
                    </button>
                    <p className="text-center text-md m-2">New here? <Link href="/register" className="text-[#00a5ec] hover:underline">Register</Link></p>
                </form>
            </div>
        </div>
    );
}
