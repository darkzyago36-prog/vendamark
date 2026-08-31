import React from 'react';
import { Icons } from '../components/Icons';

export default function AboutView() {
  const pillars = [
    { icon: Icons.Megaphone, title: 'Marketing', desc: 'Estratégias avançadas de atração, conversão e retenção. Domine as ferramentas digitais para construir marcas fortes.' },
    { icon: Icons.TrendingUp, title: 'Vendas', desc: 'Técnicas de persuasão, negociação e fechamento. Transforme leads em clientes fieis com abordagens consultivas.' },
    { icon: Icons.BookOpen, title: 'Gestão', desc: 'Liderança eficaz, otimização de processos e análise de métricas para garantir a escalabilidade sustentável.' },
    { icon: Icons.Briefcase, title: 'Negócios', desc: 'Visão sistêmica, inovação de modelos e planejamento estratégico para navegar em cenários competitivos.' },
  ];

  return (
    <div className="w-full flex flex-col">
      {/* Mission Section */}
      <section className="relative w-full py-24 border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
            <div className="lg:col-span-6 lg:pr-8 flex flex-col gap-8">
              <div className="flex items-center gap-4">
                <span className="font-serif italic text-4xl text-[#C6FF00] leading-none">03.</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black">
                  Sobre a VendaMark
                </span>
              </div>
              <h1 className="text-[64px] lg:text-[80px] font-bold leading-[0.85] tracking-tighter uppercase mb-2">
                Nossa missão é <br />
                <span className="font-serif italic text-[#C6FF00] normal-case tracking-normal">democratizar</span><br />
                o ensino.
              </h1>
              <p className="font-serif text-lg leading-relaxed text-[#AAA] max-w-xl">
                Acreditamos que o conhecimento transforma trajetórias. Na VendaMark, unimos inovação tecnológica a uma metodologia prática para capacitar a próxima geração de líderes.
              </p>
            </div>
            
            <div className="lg:col-span-6 relative">
              <div className="w-full aspect-[4/3] bg-[#151515] overflow-hidden relative z-10 border border-[#222]">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2070" 
                  alt="Equipe VendaMark" 
                  className="w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
              </div>
              
              <div className="absolute -bottom-8 -left-8 bg-[#0C0C0C] p-6 shadow-2xl border border-[#222] z-20">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 border border-[#333] flex items-center justify-center text-[#C6FF00]">
                    <Icons.Users className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-serif italic text-3xl text-white m-0">+50k</p>
                    <p className="text-[9px] uppercase tracking-widest text-[#888] font-bold">Alunos formados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="w-full py-24 relative overflow-hidden border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16 max-w-2xl flex flex-col gap-6">
            <h2 className="font-serif italic text-[56px] text-[#C6FF00] leading-none">Nossos Pilares</h2>
            <p className="font-serif text-[#AAA] text-lg">A base da nossa metodologia é construída sobre quatro áreas fundamentais para o sucesso no mercado atual.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, i) => (
              <div key={i} className="bg-[#151515] p-10 border border-[#222] hover:border-[#333] transition-colors relative group">
                <div className="absolute top-8 right-8 text-[10px] text-[#555] uppercase font-bold tracking-[0.2em]">0{i + 1}</div>
                <div className="w-12 h-12 rounded-sm bg-[#0C0C0C] flex items-center justify-center mb-8 border border-[#333] text-white group-hover:text-[#C6FF00] transition-colors">
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-4">{pillar.title}</h3>
                <p className="text-[#888] font-serif text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
