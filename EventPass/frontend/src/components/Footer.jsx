import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12 mt-auto border-t border-gray-800">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="space-y-4">
                        <h3 className="text-white text-lg font-bold">MDB Maranhão</h3>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Construindo um futuro melhor para todos os maranhenses através da democracia e do trabalho sério.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Links Rápidos</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-green-400 transition-colors">Início</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Sobre</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Agenda</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Notícias</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-green-400 transition-colors">Termos de Uso</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Política de Privacidade</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Transparência</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contato</h4>
                        <ul className="space-y-2 text-sm">
                            <li>contato@mdbma.org.br</li>
                            <li>(98) 3232-0000</li>
                            <li>São Luís - MA</li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t border-gray-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} MDB Maranhão. Todos os direitos reservados.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <span>Desenvolvido com tecnologia de ponta</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
