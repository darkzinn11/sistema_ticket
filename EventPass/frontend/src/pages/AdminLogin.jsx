import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Lock } from 'lucide-react';
import Header from '../components/Header';

export default function AdminLogin() {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin') {
            // In a real app, use a context or proper auth
            localStorage.setItem('adminAuth', 'true');
            navigate('/admin/panel');
        } else {
            setError('Senha incorreta');
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-100">
            <Header />
            <div className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-sm bg-white p-8 rounded-xl shadow-lg">
                    <div className="flex justify-center mb-6">
                        <div className="bg-gray-900 text-white p-3 rounded-full shadow-lg">
                            <Lock size={24} />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Acesso Administrativo</h2>
                    {error && (
                        <div className="mb-4 p-2 bg-red-100 text-red-700 rounded text-sm text-center border border-red-200">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Senha de Acesso</label>
                            <input
                                type="password"
                                placeholder="••••••"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoFocus
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-2 px-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium shadow-md"
                        >
                            Entrar
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
