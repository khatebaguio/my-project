"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Matches the structure you were testing in Postman (image_c097b4.png)
        const endpoint = isLogin ? 'login' : 'register';
        
        try {
            const response = await fetch(`http://localhost:8000/api/auth/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                // Store token if your backend provides one (image_c0263c.png shows a response object)
                if (data.access_token) {
                    localStorage.setItem('token', data.access_token);
                }
                router.push('/dashboard');
            } else {
                alert(data.message || "Authentication failed");
            }
        } catch (error) {
            console.error("Error connecting to backend:", error);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#F7F9FC] p-4">
            {/* Main Container based on image_bfc1e2.png styling */}
            <div className="w-full max-w-[380px] p-10 bg-white rounded-[20px] shadow-sm border border-gray-50">
                
                <h2 className="mb-8 text-3xl font-semibold text-center text-gray-800">
                    {isLogin ? 'Log in' : 'Sign up'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Field - Only for Sign Up */}
                    {!isLogin && (
                        <div className="relative">
                            <input
                                type="text"
                                placeholder=" "
                                className="peer w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 transition-all"
                                required
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                            <label className="absolute left-3 top-3 text-gray-400 pointer-events-none transition-all 
                                peer-focus:-top-2 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-500 peer-focus:bg-white peer-focus:px-1
                                peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1">
                                Name
                            </label>
                        </div>
                    )}
                    
                    {/* Email Field */}
                    <div className="relative">
                        <input
                            type="email"
                            placeholder=" "
                            className="peer w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 transition-all"
                            required
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                        <label className="absolute left-3 top-3 text-gray-400 pointer-events-none transition-all 
                            peer-focus:-top-2 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-500 peer-focus:bg-white peer-focus:px-1
                            peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1">
                            Email
                        </label>
                    </div>
                    
                    {/* Password Field */}
                    <div className="relative">
                        <input
                            type="password"
                            placeholder=" "
                            className="peer w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 transition-all"
                            required
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                        <label className="absolute left-3 top-3 text-gray-400 pointer-events-none transition-all 
                            peer-focus:-top-2 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-500 peer-focus:bg-white peer-focus:px-1
                            peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1">
                            Password
                        </label>
                    </div>

                    <button type="submit" className="w-full py-3 text-white bg-[#0095FF] rounded-lg font-bold text-lg hover:bg-blue-600 transition-colors shadow-md">
                        {isLogin ? 'Log in' : 'Sign up'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    {isLogin ? "Already have an account?" : "Already have an account?"} 
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="ml-1 text-blue-500 font-medium hover:underline"
                    >
                        {isLogin ? "Sign up" : "Log In"}
                    </button>
                </div>

                {/* Social Login Separator */}
                <div className="relative flex items-center justify-center my-8">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="flex-shrink mx-4 text-gray-400 text-xs">or</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                </div>
            </div>
        </div>
    );
}