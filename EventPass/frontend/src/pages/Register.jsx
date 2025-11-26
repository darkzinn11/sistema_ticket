import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';
import banner from '../assets/banner.png';
import logo from '../assets/logo.svg';

const API_URL = 'http://localhost:3000';

export default function Register() {
    const location = useLocation();
    const navigate = useNavigate();
    const { ticketType } = location.state || { ticketType: 'Geral' };

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [cpf, setCpf] = useState('');
    const [phone, setPhone] = useState('');
    const [city, setCity] = useState('');
    const [role, setRole] = useState('');
    const [affiliation, setAffiliation] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, cpf, phone, city, role, affiliation, ticketType }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Registration failed');
            }

            navigate('/success', { state: { ticketData: data } });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col font-sans relative overflow-x-hidden bg-gray-50">
            {/* Background System */}
            <div className="fixed inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-top bg-no-repeat transition-all duration-1000"
                    style={{
                        backgroundImage: `url(${banner})`,
                        filter: 'blur(40px) saturate(1.2)',
                        transform: 'scale(1.2)',
                    }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-gray-50/80 to-gray-50"></div>
            </div>

            {/* Custom Top Bar for Register - Explicitly different from Header */}
            <div className="relative z-50 w-full max-w-7xl mx-auto px-6 py-6 flex justify-center md:justify-start">
                <button
                    onClick={() => navigate('/')}
                    className="group transition-transform hover:scale-105 bg-white/10 backdrop-blur-sm p-2 rounded-2xl border border-white/20 shadow-lg"
                >
                    <img src={logo} alt="MDB Maranhão" className="h-16 w-auto drop-shadow-lg" />
                </button>
            </div>

            <div className={`relative z-10 flex-grow flex items-center justify-center p-4 py-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="w-full max-w-2xl bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50">
                    <button
                        onClick={() => navigate(-1)}
                        className="group flex items-center text-gray-500 hover:text-green-600 mb-8 text-sm font-medium transition-colors"
                    >
                        <div className="p-2 bg-white rounded-full shadow-sm group-hover:shadow-md mr-3 transition-all">
                            <ArrowLeft size={18} />
                        </div>
                        Voltar para o início
                    </button>

                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Finalizar Inscrição</h2>
                        <p className="text-gray-500 text-lg">
                            Você está se inscrevendo como <span className="font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">{ticketType}</span>
                        </p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-700 rounded-2xl flex items-center gap-3 text-sm shadow-sm">
                            <div className="p-2 bg-red-100 rounded-full text-red-600">
                                <AlertTriangle size={20} />
                            </div>
                            <span className="font-medium">{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 ml-1">Nome Completo</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="block w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all shadow-sm"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Seu nome completo"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="cpf" className="block text-sm font-semibold text-gray-700 ml-1">CPF</label>
                                <input
                                    type="text"
                                    id="cpf"
                                    required
                                    className="block w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all shadow-sm"
                                    value={cpf}
                                    onChange={(e) => setCpf(e.target.value)}
                                    placeholder="000.000.000-00"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 ml-1">Telefone (WhatsApp)</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    required
                                    className="block w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all shadow-sm"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="(99) 99999-9999"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="city" className="block text-sm font-semibold text-gray-700 ml-1">Cidade</label>
                                <input
                                    type="text"
                                    id="city"
                                    required
                                    className="block w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all shadow-sm"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    placeholder="Sua cidade"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 ml-1">E-mail</label>
                            <input
                                type="email"
                                id="email"
                                required
                                className="block w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all shadow-sm"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="seu@email.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="role" className="block text-sm font-semibold text-gray-700 ml-1">Função</label>
                            <div className="relative">
                                <select
                                    id="role"
                                    required
                                    className="block w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all shadow-sm appearance-none"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option value="">Selecione sua função</option>
                                    <option value="Prefeito">Prefeito</option>
                                    <option value="Vice Prefeito">Vice Prefeito</option>
                                    <option value="Ex-Prefeito">Ex-Prefeito</option>
                                    <option value="Presidente de Câmara">Presidente de Câmara</option>
                                    <option value="Deputado Federal">Deputado Federal</option>
                                    <option value="Deputado Estadual">Deputado Estadual</option>
                                    <option value="Vereador">Vereador</option>
                                    <option value="Liderança Política">Liderança Política</option>
                                    <option value="Liderança Comunitária">Liderança Comunitária</option>
                                    <option value="Assessor de Comunicação">Assessor de Comunicação</option>
                                    <option value="Imprensa">Imprensa</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 pt-2">
                            <label className="block text-sm font-semibold text-gray-700 ml-1">Vínculo</label>
                            <div className="grid grid-cols-2 gap-4">
                                <label className={`flex items-center justify-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${affiliation === 'MDB' ? 'bg-green-50 border-green-500 text-green-700 shadow-sm' : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'}`}>
                                    <input
                                        type="radio"
                                        name="affiliation"
                                        value="MDB"
                                        required
                                        checked={affiliation === 'MDB'}
                                        onChange={(e) => setAffiliation(e.target.value)}
                                        className="w-4 h-4 text-green-600 focus:ring-green-500"
                                    />
                                    <span className="font-medium">Sou do MDB</span>
                                </label>
                                <label className={`flex items-center justify-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${affiliation === 'Convidado' ? 'bg-green-50 border-green-500 text-green-700 shadow-sm' : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'}`}>
                                    <input
                                        type="radio"
                                        name="affiliation"
                                        value="Convidado"
                                        required
                                        checked={affiliation === 'Convidado'}
                                        onChange={(e) => setAffiliation(e.target.value)}
                                        className="w-4 h-4 text-green-600 focus:ring-green-500"
                                    />
                                    <span className="font-medium">Sou Convidado</span>
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 px-6 mt-4 border border-transparent rounded-xl shadow-lg shadow-green-600/20 text-white bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 font-bold text-lg transition-all transform hover:-translate-y-0.5"
                        >
                            {loading ? 'Processando...' : 'CONFIRMAR INSCRIÇÃO'}
                        </button>
                    </form>
                </div>
            </div>
            <div className="relative z-10">
                <Footer />
            </div>
        </div>
    );
}
