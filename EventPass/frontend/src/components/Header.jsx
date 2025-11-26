import React from 'react';
import { Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import logo from '../assets/logo.svg';

export default function Header() {
    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <img src={logo} alt="MDB Maranhão" className="h-16 w-auto" />
                        </Link>
                    </div>
                    <nav className="flex items-center gap-4">
                        <Link
                            to="/admin"
                            className="flex items-center gap-2 text-gray-600 hover:text-green-600 font-medium transition-colors"
                        >
                            <LogIn size={20} />
                            <span className="hidden sm:inline">Admin Login</span>
                        </Link>
                    </nav>
                </div>
            </div>
            {/* Gradient Border */}
            <div className="h-1.5 bg-gradient-to-r from-green-600 via-green-400 to-yellow-400 shadow-md"></div>
        </header>
    );
}
