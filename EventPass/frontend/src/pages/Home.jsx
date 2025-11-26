import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, LogIn, ChevronRight, Mail, Instagram, Facebook, Youtube, Twitter, X } from 'lucide-react';
import Footer from '../components/Footer';
import banner from '../assets/banner.png';
import logo from '../assets/logo.svg';

export default function Home() {
    const navigate = useNavigate();
    const [isVisible, setIsVisible] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="min-h-screen flex flex-col font-sans relative overflow-x-hidden bg-gray-50">
            {/* Background System */}
            <div className="fixed inset-0 z-0">
                {/* Blurred Banner Layer - Fades out towards bottom */}
                <div
                    className="absolute inset-0 bg-cover bg-top bg-no-repeat transition-all duration-1000"
                    style={{
                        backgroundImage: `url(${banner})`,
                        filter: 'blur(40px) saturate(1.2)',
                        transform: 'scale(1.2)',
                    }}
                ></div>
                {/* Gradient Overlay for Fade Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-gray-50/80 to-gray-50"></div>
            </div>

            {/* Top Bar (Ultra Minimal) */}
            <div className="relative z-50 w-full max-w-7xl mx-auto px-6 py-6 flex justify-end items-center">
                <button
                    onClick={() => navigate('/admin')}
                    className="group flex items-center gap-2 text-sm font-medium text-white/90 bg-white/10 hover:bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40 shadow-lg hover:shadow-xl"
                >
                    <LogIn size={16} className="group-hover:scale-110 transition-transform" />
                    <span>Área Administrativa</span>
                </button>
            </div>

            {/* Main Content */}
            <main className={`relative z-10 flex-grow w-full max-w-5xl mx-auto px-4 pb-20 space-y-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

                {/* Banner Card - Hero */}
                <div className="group relative w-full bg-white/5 backdrop-blur-sm rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/20 transform transition-all duration-500 hover:scale-[1.01]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                    <img
                        src={banner}
                        alt="Convenção Estadual MDB Maranhão"
                        className="w-full h-auto object-cover shadow-inner"
                    />
                </div>

                {/* Info Card */}
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-12 flex flex-col items-center text-center gap-8 border border-white/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-500 mb-16">
                    <div className="space-y-6 w-full max-w-3xl">
                        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                            Convenção Estadual
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-400">
                                MDB Maranhão
                            </span>
                        </h1>
                        <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-2">
                            <div className="flex items-center gap-3 text-gray-600 bg-gray-50/80 px-5 py-3 rounded-2xl border border-gray-100 shadow-sm">
                                <div className="p-2 bg-green-100 rounded-xl text-green-600">
                                    <Calendar size={22} />
                                </div>
                                <span className="font-medium text-lg">27 de Novembro • 08:00</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600 bg-gray-50/80 px-5 py-3 rounded-2xl border border-gray-100 shadow-sm">
                                <div className="p-2 bg-green-100 rounded-xl text-green-600">
                                    <MapPin size={22} />
                                </div>
                                <span className="font-medium text-lg">(CEPRAMA) - São Luís - Maranhão - Brasil</span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/register')}
                        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 group overflow-hidden bg-gradient-to-r from-green-600 to-green-500 text-white font-bold py-5 px-12 rounded-full shadow-xl shadow-green-600/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-600/40 active:scale-95 whitespace-nowrap z-20"
                    >
                        <span className="relative z-10 flex items-center gap-2 text-lg">
                            REALIZAR INSCRIÇÃO <ChevronRight size={20} />
                        </span>
                    </button>
                </div>

                {/* About Section */}
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-10 md:p-12 text-center space-y-8">
                    <h2 className="text-3xl font-bold text-gray-900">Grande convenção estadual do MDB Maranhão!</h2>
                    <p className="text-gray-600 leading-relaxed text-lg max-w-3xl mx-auto font-light">
                        Vem aí a nossa <strong className="text-green-700 font-semibold">Convenção Estadual </strong> , um grande encontro de ideias, reencontros e muita energia boa para escrevemos juntos os próximos passos do partido no nosso estado.

                        É momento de renovar forças, alinhar projetos e mostrar que o MDB segue vivo, presente e cada vez mais preparado para os desafios do futuro.

                        Se você é filiado, liderança, jovem ou simpatizante da nossa história, esse convite também é pra você:

                        No dia 28/11, às 17h no CEPRAMA você tem um encontro marcado com a gente!

                        Acompanha nossas redes e vem fazer parte desse dia que promete ser um marco na caminhada do MDB no Maranhão.
                        <br /><br />
                    </p>
                </div>

                {/* Map Card (Moved Up) */}
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-6">
                    <div className="aspect-video w-full bg-gray-100 rounded-3xl flex items-center justify-center relative overflow-hidden group shadow-inner">
                        <iframe
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            scrolling="no"
                            marginHeight="0"
                            marginWidth="0"
                            src="https://maps.google.com/maps?q=-2.5415414065089905,-44.29929439992193&t=&z=17&ie=UTF8&iwloc=&output=embed"
                            className="rounded-3xl filter grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                        ></iframe>
                    </div>
                </div>

                {/* Organizer Card */}
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-10 text-center space-y-8">
                    <div className="flex flex-col items-center gap-4">
                        <img src={logo} alt="MDB Maranhão" className="h-20 w-auto object-contain" />
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Organizado por</h3>
                            <p className="text-gray-600">Movimento Democrático Brasileiro - MA</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button
                            onClick={() => setIsContactModalOpen(true)}
                            className="flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-gray-300 hover:border-green-500 hover:text-green-600 transition-all font-medium text-gray-700"
                        >
                            <Mail size={20} />
                            ENTRAR EM CONTATO
                        </button>
                        <button
                            onClick={() => setIsSocialModalOpen(true)}
                            className="flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-gray-300 hover:border-green-500 hover:text-green-600 transition-all font-medium text-gray-700"
                        >
                            <Instagram size={20} />
                            REDES SOCIAIS
                        </button>
                    </div>
                </div>

            </main>

            {/* Contact Modal */}
            {isContactModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative animate-in fade-in zoom-in duration-300">
                        <button
                            onClick={() => setIsContactModalOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            <X size={24} />
                        </button>

                        <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">Contato com o Organizador</h3>

                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Nome</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" placeholder="Nome" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">E-mail</label>
                                    <input type="email" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" placeholder="E-mail" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <label className="text-sm font-medium text-gray-700">Mensagem</label>
                                    <span className="text-xs text-gray-400">/ 1000</span>
                                </div>
                                <textarea className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none h-32 resize-none" placeholder="Mensagem"></textarea>
                            </div>

                            <div className="flex items-start gap-2 text-sm text-gray-600">
                                <input type="checkbox" className="mt-1" />
                                <p>Esse canal de comunicação é exclusivo para as dúvidas dos participantes sobre o evento.</p>
                            </div>

                            <div className="flex justify-center pt-4 gap-4">
                                <button type="button" onClick={() => setIsContactModalOpen(false)} className="px-6 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 font-medium">
                                    CANCELAR
                                </button>
                                <button type="submit" className="px-6 py-2 rounded-full bg-green-600 text-white hover:bg-green-700 font-medium shadow-lg">
                                    ENVIAR MENSAGEM
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Social Modal */}
            {isSocialModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-in fade-in zoom-in duration-300 text-center">
                        <button
                            onClick={() => setIsSocialModalOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            <X size={24} />
                        </button>

                        <h3 className="text-2xl font-bold mb-8 text-gray-800">Nossas Redes Sociais</h3>

                        <div className="grid grid-cols-2 gap-4">
                            <a href="#" className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                                <div className="p-3 bg-black text-white rounded-full group-hover:scale-110 transition-transform">
                                    <Twitter size={24} /> {/* Using Twitter icon for X as lucide might not have X specifically yet, or it's the same */}
                                </div>
                                <span className="font-medium text-gray-700">X / Twitter</span>
                            </a>
                            <a href="#" className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                                <div className="p-3 bg-blue-600 text-white rounded-full group-hover:scale-110 transition-transform">
                                    <Facebook size={24} />
                                </div>
                                <span className="font-medium text-gray-700">Facebook</span>
                            </a>
                            <a href="#" className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                                <div className="p-3 bg-pink-600 text-white rounded-full group-hover:scale-110 transition-transform">
                                    <Instagram size={24} />
                                </div>
                                <span className="font-medium text-gray-700">Instagram</span>
                            </a>
                            <a href="#" className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                                <div className="p-3 bg-red-600 text-white rounded-full group-hover:scale-110 transition-transform">
                                    <Youtube size={24} />
                                </div>
                                <span className="font-medium text-gray-700">Youtube</span>
                            </a>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}
