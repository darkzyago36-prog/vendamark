import React from 'react';
import { ViewState } from '../data';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export default function Layout({ children, currentView, onNavigate }: LayoutProps) {
  const navItems = [
    { id: 'home', label: 'Início' },
    { id: 'courses', label: 'Cursos' },
    { id: 'about', label: 'Sobre' },
    { id: 'contact', label: 'Contato' },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#0C0C0C] border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-4 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <img src="/logo.jpeg" alt="VendaMark Logo" className="h-10 w-auto" />
            <span className="font-serif italic text-2xl tracking-tighter">VendaMark</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] text-[#888] font-medium">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`transition-colors ${
                  currentView === item.id || (currentView === 'course-detail' && item.id === 'courses')
                    ? 'text-white border-b border-white pb-1'
                    : 'hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <button className="hidden md:block text-[11px] uppercase tracking-[0.2em] text-[#888] font-medium hover:text-white transition-colors">
              Entrar
            </button>
            <div className="w-5 h-5 flex flex-col justify-center gap-1 cursor-pointer">
              <div className="h-[1px] w-full bg-white"></div>
              <div className="h-[1px] w-full bg-white"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0C0C0C] border-t border-[#222] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/logo.jpeg" alt="VendaMark Logo" className="h-10 w-auto" />
                <span className="font-serif italic text-2xl tracking-tighter">VendaMark</span>
              </div>
              <p className="text-[11px] uppercase tracking-widest text-[#888] font-medium leading-relaxed">
                "Seu conhecimento, seu negócio, seu crescimento."
              </p>
            </div>
            
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black mb-4">Institucional</h4>
              <div className="flex flex-col gap-3">
                <a href="#" className="text-xs text-[#888] font-medium hover:text-white transition-colors">Termos de Uso</a>
                <a href="#" className="text-xs text-[#888] font-medium hover:text-white transition-colors">Privacidade</a>
                <a href="#" className="text-xs text-[#888] font-medium hover:text-white transition-colors">Afiliados</a>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black mb-4">Redes Sociais</h4>
              <div className="flex flex-col gap-3">
                <a href="#" className="text-xs text-[#888] font-medium hover:text-white transition-colors">Instagram</a>
                <a href="#" className="text-xs text-[#888] font-medium hover:text-white transition-colors">YouTube</a>
                <a href="#" className="text-xs text-[#888] font-medium hover:text-white transition-colors">LinkedIn</a>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black mb-4">Contato</h4>
              <div className="flex flex-col gap-3 text-xs text-[#888] font-medium">
                <p>contato@vendamark.com</p>
                <p>+55 (11) 9999-9999</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-[#222] pt-8 flex items-center justify-between text-[9px] uppercase tracking-widest text-[#444] font-medium">
            <span>© 2024 VendaMark</span>
            <span>Design: Aura / Studio</span>
            <span>Version: Vol_04</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
