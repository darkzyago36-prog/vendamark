import React from 'react';
import { Icons } from '../components/Icons';

export default function ContactView() {
  return (
    <div className="w-full flex flex-col relative overflow-hidden">
      <section className="w-full max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          
          {/* Left Info Column */}
          <div className="w-full lg:w-5/12 flex flex-col gap-12">
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-4">
                <span className="font-serif italic text-4xl text-[#C6FF00] leading-none">04.</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black">
                  Suporte 24/7
                </span>
              </div>
              <h1 className="text-[64px] lg:text-[80px] font-bold leading-[0.85] tracking-tighter uppercase">Fale Conosco</h1>
              <p className="font-serif text-lg leading-relaxed text-[#AAA] max-w-[90%]">
                Dúvidas sobre os cursos? Problemas de acesso? Ou quer falar de negócios? Nossa equipe está pronta para acelerar seu crescimento.
              </p>
            </div>
            
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-6 p-8 bg-[#151515] hover:bg-[#222] transition-colors border border-[#222] group cursor-pointer">
                <div className="w-14 h-14 bg-[#0C0C0C] flex items-center justify-center shrink-0 border border-[#333] text-white group-hover:text-[#C6FF00] transition-colors">
                  <Icons.Mail className="w-7 h-7" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold uppercase tracking-widest text-white">Email de Suporte</h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-bold mb-2">Para dúvidas gerais</p>
                  <a href="#" className="font-serif italic text-lg text-[#C6FF00] hover:text-white transition-colors">suporte@vendamark.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-6 p-8 bg-[#151515] hover:bg-[#222] transition-colors border border-[#222] group cursor-pointer">
                <div className="w-14 h-14 bg-[#0C0C0C] flex items-center justify-center shrink-0 border border-[#333] text-white group-hover:text-[#C6FF00] transition-colors">
                  <Icons.Phone className="w-7 h-7" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold uppercase tracking-widest text-white">WhatsApp</h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-bold mb-2">Parcerias e afiliados</p>
                  <a href="#" className="font-serif italic text-lg text-[#C6FF00] hover:text-white transition-colors">+55 (11) 9999-9999</a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Form Column */}
          <div className="w-full lg:w-7/12 relative">
            <div className="bg-[#151515] p-10 lg:p-14 relative z-10 border border-[#222]">
              <h2 className="font-serif italic text-4xl mb-10 text-white">Envie uma mensagem</h2>
              
              <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-3 group">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#555] group-focus-within:text-[#C6FF00] transition-colors">Nome Completo</label>
                    <input 
                      type="text" 
                      className="bg-[#0C0C0C] border border-[#333] text-white p-4 rounded-sm outline-none focus:border-[#C6FF00] transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-3 group">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#555] group-focus-within:text-[#C6FF00] transition-colors">E-mail Corporativo</label>
                    <input 
                      type="email" 
                      className="bg-[#0C0C0C] border border-[#333] text-white p-4 rounded-sm outline-none focus:border-[#C6FF00] transition-all"
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-3 group">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#555] group-focus-within:text-[#C6FF00] transition-colors">Assunto</label>
                  <div className="relative">
                    <select className="w-full bg-[#0C0C0C] border border-[#333] text-white p-4 rounded-sm outline-none focus:border-[#C6FF00] transition-all appearance-none cursor-pointer font-serif italic text-base">
                      <option value="suporte">Suporte Técnico</option>
                      <option value="vendas">Dúvida sobre Cursos</option>
                      <option value="outros">Outro</option>
                    </select>
                    <Icons.ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none" />
                  </div>
                </div>
                
                <div className="flex flex-col gap-3 group">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#555] group-focus-within:text-[#C6FF00] transition-colors">Mensagem</label>
                  <textarea 
                    rows={5}
                    className="bg-[#0C0C0C] border border-[#333] text-white p-4 rounded-sm outline-none focus:border-[#C6FF00] transition-all resize-none"
                  ></textarea>
                </div>
                
                <button className="mt-4 bg-white text-black font-black text-[12px] uppercase tracking-widest py-5 px-8 flex items-center justify-center gap-3 hover:bg-[#C6FF00] transition-all group w-full md:w-auto self-start border border-white">
                  Enviar Mensagem
                  <Icons.ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
