'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from "next/link";

const EmployerRegister = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        mobile: '',
    });

    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch('/api/auth/employers/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        });

        if (res.ok) {
            router.push('/jobs/post');
        } else {
            const data = await res.json();
            alert(data.message);
        }
    };

    return (
        <div>
            <header className="flex items-center justify-between px-6 py-4 shadow-sm">
                <Link href="/">
                    <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749620678/Screenshot_2025-06-11_111328_nw28ad.png" className="h-[50px]" />
                </Link>
                <div className="flex items-center space-x-4">
                    <Link href="/">
                    <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                        Home
                    </button>
                    </Link>
                    <Link href="/login">
                    <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                        Login
                    </button>
                    </Link>
                </div>
            </header>
            <div className='p-6 flex justify-between'>
                <div>
                    <h1 className='text-[40px] font-bold'>Hire Interns & Freshers <span className='text-[#00a5ec]'>Faster</span> </h1>
                    <p className='text-[25px] font-medium'>Post Internships & Hire Talent with up to 2 Years of Experience</p>
                    <img src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749622320/Screenshot_2025-06-11_114143_gkatkx.png" className='h-[400px]' />
                </div>
                <div className="flex items-center justify-center mt-8">
                    <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-lg w-full max-w-md space-y-4 shadow-[0_4px_20px_#b3d9f8] ">
                        <label>Official Email Id</label>
                        <input type="email" name="email" placeholder="name@company.com" value={formData.email} onChange={handleChange} required className="w-full border p-3 rounded m-1 border-gray-200 text-[15px]" />
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Minimum 6 characters" value={formData.password} onChange={handleChange} required className="w-full border p-3 rounded m-1 border-gray-200 text-[15px]" />
                        <div className="flex gap-2">
                            <div>
                                <label>First Name</label>
                                <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required className="w-full border p-3 rounded m-1 border-gray-200 text-[15px]" />
                            </div>
                            <div>
                                <label>Last Name</label>
                                <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required className="w-full border p-3 rounded m-1 border-gray-200 text-[15px]" />
                            </div>
                        </div>
                        <label>Mobile Number</label>
                        <div className="flex items-center border rounded-lg overflow-hidden w-full max-w-md m-1 border-[#d1d7e0] text-[15px]">
                            <input type="text" placeholder="+91" defaultValue="+91" maxLength={3} className="w-16 px-4 py-3 outline-none bg-white text-gray-700 border-r border-[#d1d7e0] text-center" />
                            <input name="mobile" type="tel" placeholder="Mobile number" value={formData.mobile} onChange={handleChange} className="w-full px-3 py-3 outline-none bg-white" />
                        </div>
                        <button type="submit"
                            className="w-full bg-[#00a5ec] text-white py-3 rounded hover:bg-blue-700 transition mt-2 m-1">Post for Free</button>
                        <p className="text-center text-md m-2">Already registered? <Link href="/employers/login" className="text-[#00a5ec] hover:underline">Login</Link></p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EmployerRegister;
