import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scan, CheckCircle, XCircle, AlertTriangle, LogOut } from 'lucide-react';

const API_URL = 'http://localhost:3000';

export default function AdminPanel() {
    const navigate = useNavigate();
    const [code, setCode] = useState('');
    const [status, setStatus] = useState('idle'); // idle, valid, used, invalid
    const [scannedUser, setScannedUser] = useState(null);
    const inputRef = useRef(null);

    useEffect(() => {
        const auth = localStorage.getItem('adminAuth');
        if (auth !== 'true') {
            navigate('/admin');
        }
    }, [navigate]);

    // Keep focus on input for barcode scanners
    useEffect(() => {
        const interval = setInterval(() => {
            if (inputRef.current && document.activeElement !== inputRef.current) {
                inputRef.current.focus();
            }
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleScan = async (e) => {
        e.preventDefault();
        if (!code) return;

        try {
            const response = await fetch(`${API_URL}/validate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code }),
            });

            const data = await response.json();

            if (response.status === 200) {
                setStatus('valid');
                setScannedUser(data.user);
            } else if (response.status === 400 && data.error === 'Already Used') {
                setStatus('used');
                setScannedUser(data.user);
            } else {
                setStatus('invalid');
                setScannedUser(null);
            }
        } catch (err) {
            setStatus('invalid');
        }

        setCode('');

        // Reset status after 3 seconds
        setTimeout(() => {
            setStatus('idle');
            setScannedUser(null);
        }, 3000);
    };

    const handleLogout = () => {
        localStorage.removeItem('adminAuth');
        navigate('/');
    };

    let bgColor = 'bg-gray-100';
    if (status === 'valid') bgColor = 'bg-green-500';
    if (status === 'used') bgColor = 'bg-yellow-500';
    if (status === 'invalid') bgColor = 'bg-red-500';

    return (
        <div className={`min-h-screen flex flex-col transition-colors duration-300 ${bgColor}`}>
            <div className="bg-white/90 backdrop-blur-sm shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
                <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <Scan /> Painel de Portaria
                </h1>
                <button onClick={handleLogout} className="text-gray-600 hover:text-red-600 flex items-center gap-1 text-sm font-medium">
                    <LogOut size={16} /> Sair
                </button>
            </div>

            <div className="flex-grow flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg text-center">

                    <form onSubmit={handleScan} className="mb-8">
                        <input
                            ref={inputRef}
                            type="text"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 text-center font-mono tracking-wider"
                            placeholder="Aguardando Leitura..."
                            autoFocus
                            autoComplete="off"
                        />
                        <p className="text-xs text-gray-400 mt-2">Mantenha o foco neste campo para usar o leitor USB</p>
                    </form>

                    <div className="h-64 flex items-center justify-center">
                        {status === 'idle' && (
                            <div className="text-gray-300 flex flex-col items-center">
                                <Scan size={96} className="mb-4 opacity-50" />
                                <p className="text-xl font-medium">Pronto para Escanear</p>
                            </div>
                        )}
                        {status === 'valid' && (
                            <div className="text-green-600 flex flex-col items-center animate-bounce">
                                <CheckCircle size={96} className="mb-4" />
                                <h3 className="text-3xl font-bold">ACESSO PERMITIDO</h3>
                                <p className="text-xl text-gray-800 mt-2 font-semibold">{scannedUser?.name}</p>
                                <p className="text-sm text-gray-500 mt-1 uppercase">{scannedUser?.ticketType || 'Geral'}</p>
                            </div>
                        )}
                        {status === 'used' && (
                            <div className="text-yellow-600 flex flex-col items-center animate-pulse">
                                <AlertTriangle size={96} className="mb-4" />
                                <h3 className="text-3xl font-bold">JÁ UTILIZADO</h3>
                                <p className="text-xl text-gray-800 mt-2 font-semibold">{scannedUser?.name}</p>
                                <p className="text-sm text-gray-600 mt-1">Entrou às: {new Date(scannedUser?.checkedInAt).toLocaleTimeString()}</p>
                            </div>
                        )}
                        {status === 'invalid' && (
                            <div className="text-red-600 flex flex-col items-center animate-shake">
                                <XCircle size={96} className="mb-4" />
                                <h3 className="text-3xl font-bold">INGRESSO INVÁLIDO</h3>
                                <p className="text-gray-500 mt-2">Código não encontrado no sistema.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
