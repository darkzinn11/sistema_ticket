import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Download } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Success() {
    const location = useLocation();
    const navigate = useNavigate();
    const { ticketData } = location.state || {};

    useEffect(() => {
        if (!ticketData) {
            navigate('/');
        }
    }, [ticketData, navigate]);

    if (!ticketData) return null;

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <div className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-xl border-t-4 border-green-500 text-center">
                    <div className="bg-green-100 text-green-600 p-4 rounded-full inline-block mb-6">
                        <CheckCircle size={48} />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Inscrição Confirmada!</h2>
                    <p className="text-gray-600 mb-8">Seu ingresso para o evento foi gerado com sucesso.</p>

                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 inline-block w-full max-w-sm mx-auto shadow-inner">
                        <img src={ticketData.qrCode} alt="QR Code" className="w-full h-auto rounded-lg mix-blend-multiply" />
                        <div className="mt-4 pt-4 border-t border-gray-200">
                            <p className="text-xs text-gray-500 uppercase tracking-wide">ID do Ingresso</p>
                            <p className="font-mono text-gray-800 font-bold break-all">{ticketData.ticket.id}</p>
                        </div>
                        <div className="mt-2">
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Participante</p>
                            <p className="font-semibold text-gray-800">{ticketData.ticket.name}</p>
                        </div>
                    </div>

                    <div className="mt-8 space-y-3">
                        <p className="text-sm text-gray-500">Apresente este QR Code na entrada do evento.</p>
                        <Link
                            to="/"
                            className="inline-block text-green-600 hover:text-green-800 font-medium hover:underline"
                        >
                            Voltar para o Início
                        </Link>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
