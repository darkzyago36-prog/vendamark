import React from 'react';
import { Icons } from '../components/Icons';
import { ViewState } from '../data';

interface HomeViewProps {
  onNavigate: (view: ViewState) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full pt-20 pb-32 overflow-hidden min-h-[800px] flex items-center border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10 w-full">
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <span className="font-serif italic text-4xl text-[#C6FF00] leading-none">01.</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black">
                Marketing • Vendas • Gestão
              </span>
            </div>
            
            <h1 className="text-[64px] lg:text-[80px] font-bold leading-[0.85] tracking-tighter uppercase mb-4">
              Transforme seu <br />
              <span className="text-[#C6FF00] font-serif italic normal-case tracking-normal">
                Conhecimento
              </span>
              <br />
              em Resultados Reais.
            </h1>
            
            <p className="font-serif text-lg leading-relaxed text-[#AAA] max-w-2xl">
              Plataforma de alta performance para profissionais ambiciosos. Escale sua carreira com estratégias validadas em vendas corporativas e marketing digital.
            </p>
            
            <div className="flex flex-wrap items-center gap-6 mt-4">
              <button 
                onClick={() => onNavigate('courses')}
                className="px-8 py-5 bg-white text-black text-[12px] uppercase font-black tracking-widest hover:bg-[#C6FF00] transition-colors flex items-center gap-2 group"
              >
                Ver Cursos
                <Icons.ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-6 py-5 bg-[#151515] border border-[#222] text-[#888] text-[12px] uppercase font-black tracking-widest hover:text-white transition-colors flex items-center gap-3">
                <Icons.PlayCircle className="w-5 h-5 text-[#C6FF00]" />
                Ver Metodologia
              </button>
            </div>
          </div>

          {/* Abstract Visual / Dashboard Mockup */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] bg-[#151515] border border-[#222] overflow-hidden p-8 flex flex-col justify-between">
              <div className="absolute inset-0 opacity-40 bg-gradient-to-tr from-[#1a1a1a] to-[#222]"></div>
              
              <div className="relative z-10 flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-[#C6FF00]">
                    <Icons.TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black">Performance</h3>
                    <p className="font-serif italic text-4xl text-white">+342%</p>
                  </div>
                </div>
                <span className="text-[9px] text-[#C6FF00] uppercase tracking-widest font-bold">
                  Escalando
                </span>
              </div>
              
              {/* Mock Chart Bars */}
              <div className="relative z-10 w-full h-48 flex items-end gap-4 mt-8">
                {[30, 50, 40, 70, 60, 100].map((height, i) => (
                  <div 
                    key={i} 
                    className={`flex-1 ${i === 5 ? 'bg-[#C6FF00]' : 'bg-[#222]'}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ecossistema Section */}
      <section className="py-24 border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="font-serif italic text-[56px] text-[#C6FF00] leading-none mb-6">
              O Ecossistema Completo
            </h2>
            <p className="font-serif text-lg text-[#AAA] max-w-2xl mx-auto">
              Não ensinamos apenas a teoria. Entregamos o processo de ponta a ponta para você construir autoridade e escalar vendas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Icons.BookOpen, title: 'Aprenda', desc: 'Frameworks exclusivos de gestão e estratégias utilizadas pelos maiores players.' },
              { icon: Icons.Megaphone, title: 'Divulgue', desc: 'Domine marketing digital, tráfego e construção de audiência.' },
              { icon: Icons.Briefcase, title: 'Venda', desc: 'Técnicas avançadas de conversão, negociação e fechamento.' }
            ].map((item, i) => (
              <div key={i} className="bg-[#151515] p-10 flex flex-col items-start border border-[#222] hover:border-[#333] transition-colors relative group">
                <div className="absolute top-8 right-8 text-[10px] text-[#555] uppercase font-bold tracking-[0.2em]">0{i + 1}</div>
                <div className="w-12 h-12 rounded-sm bg-[#0C0C0C] border border-[#333] flex items-center justify-center mb-8 text-white group-hover:text-[#C6FF00] transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-4">{item.title}</h3>
                <p className="text-[#888] font-serif text-base leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 border-b border-[#222]">
        <div className="max-w-5xl mx-auto bg-[#151515] p-12 lg:p-16 border border-[#222] relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1">
              <h2 className="font-serif italic text-[48px] leading-[1.1] mb-8 text-white">
                Pronto para dar o próximo passo na sua carreira?
              </h2>
              <ul className="flex flex-col gap-6 mb-10">
                {['Certificados reconhecidos', 'Comunidade exclusiva', 'Atualizações mensais'].map((text, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-sm bg-[#0C0C0C] border border-[#333] flex items-center justify-center">
                      <Icons.CheckCircle2 className="w-4 h-4 text-[#C6FF00]" />
                    </div>
                    <span className="text-[14px] uppercase tracking-wider font-bold text-[#AAA]">{text}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => onNavigate('courses')}
                className="w-full md:w-auto px-10 py-5 bg-white text-black text-[12px] uppercase font-black tracking-widest hover:bg-[#C6FF00] transition-colors"
              >
                Começar Período Gratuito
              </button>
            </div>
            
            {/* Testimonial Card */}
            <div className="w-full md:w-[400px] bg-[#0C0C0C] p-10 border border-[#222]">
              <div className="flex gap-2 text-[#C6FF00] mb-6">
                {[1,2,3,4,5].map(i => <Icons.Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-serif italic text-[#AAA] text-lg leading-relaxed mb-8">
                "O módulo de Inside Sales mudou completamente a forma como minha equipe prospecta. Dobramos a conversão em 3 meses."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#222] border border-[#333]" />
                <div>
                  <p className="font-bold text-[12px] uppercase tracking-widest text-white">Camila R.</p>
                  <p className="text-[10px] text-[#888] uppercase tracking-[0.2em] mt-1">Head de Vendas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
