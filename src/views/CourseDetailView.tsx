import React from 'react';
import { Icons } from '../components/Icons';
import { COURSES } from '../data';

export default function CourseDetailView() {
  const course = COURSES[0]; // Using first course as example

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full bg-[#0C0C0C] pt-24 pb-32 border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="lg:w-1/2 flex flex-col gap-8">
              <span className="font-bold text-[10px] uppercase tracking-[0.2em] text-[#555] flex items-center gap-2">
                Formação Avançada
              </span>
              
              <h1 className="text-[48px] lg:text-[64px] font-bold leading-[0.85] tracking-tighter uppercase">
                Master em Vendas B2B: <br />
                <span className="font-serif italic text-[#C6FF00] normal-case tracking-normal">
                  Fechando Grandes Contratos
                </span>
              </h1>
              
              <p className="font-serif text-lg leading-relaxed text-[#AAA]">
                Domine as técnicas de prospecção e fechamento para o mercado corporativo. Transforme leads em parcerias de alto valor com metodologias comprovadas.
              </p>
              
              <div className="flex items-center gap-8 mt-4">
                <button className="px-8 py-5 bg-white text-black text-[12px] uppercase font-black tracking-widest hover:bg-[#C6FF00] transition-colors border border-white">
                  Matricule-se Agora
                </button>
                <div>
                  <p className="font-serif italic text-3xl text-white">R$ {course.price},00</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#888] mt-1">ou 12x de R$ 97,10</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <div className="relative aspect-video overflow-hidden border border-[#222] bg-[#151515]">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
                <button className="absolute inset-0 m-auto w-24 h-24 bg-[#0C0C0C]/50 backdrop-blur-md rounded-full flex items-center justify-center text-[#C6FF00] hover:scale-105 transition-transform border border-[#333]">
                  <Icons.PlayCircle className="w-12 h-12" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Icons.Clock, title: '40h', desc: 'Carga horária intensiva com aulas diretas ao ponto.' },
            { icon: Icons.Award, title: 'Certificado', desc: 'Reconhecido pelo mercado e válido em todo território.' },
            { icon: Icons.BookOpen, title: 'Vitalício', desc: 'Acesso permanente a todo conteúdo e atualizações.' },
            { icon: Icons.Users, title: 'Comunidade', desc: 'Networking exclusivo com outros profissionais da área.' }
          ].map((item, i) => (
            <div key={i} className="bg-[#151515] p-8 border border-[#222] group hover:border-[#333] transition-colors">
              <div className="w-12 h-12 rounded-sm bg-[#0C0C0C] flex items-center justify-center text-white group-hover:text-[#C6FF00] mb-6 border border-[#333] transition-colors">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-widest mb-4">{item.title}</h3>
              <p className="text-[#888] font-serif text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-24 border-t border-[#222]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-serif italic text-4xl mb-6 text-white">Grade Curricular</h2>
            <p className="font-serif text-[#888] mb-12 text-lg">Uma jornada estruturada para transformar sua abordagem de vendas corporativas.</p>
            
            {/* Abstract Graphic */}
            <div className="w-48 h-48 rounded-full border border-dashed border-[#333] flex items-center justify-center relative">
              <div className="w-24 h-24 border-t border-l border-[#C6FF00] transform rotate-45"></div>
            </div>
          </div>
          
          <div className="lg:col-span-8 flex flex-col gap-4">
            {[
              { num: '01', title: 'Mentalidade B2B', open: true },
              { num: '02', title: 'Prospecção Estratégica' },
              { num: '03', title: 'Qualificação de Leads' },
              { num: '04', title: 'Negociação e Fechamento' }
            ].map((mod, i) => (
              <div key={i} className={`bg-[#151515] border border-[#222] overflow-hidden transition-all ${mod.open ? 'pb-8' : ''}`}>
                <div className="p-8 flex items-center justify-between cursor-pointer hover:bg-[#222] transition-colors">
                  <div className="flex items-center gap-6">
                    <span className="font-bold text-[10px] tracking-[0.2em] text-[#C6FF00]">MÓDULO {mod.num}</span>
                    <h3 className="text-xl font-bold uppercase tracking-widest">{mod.title}</h3>
                  </div>
                  <Icons.ChevronDown className={`w-5 h-5 text-[#888] transition-transform ${mod.open ? 'rotate-180' : ''}`} />
                </div>
                {mod.open && (
                  <div className="px-8 pt-4">
                    <p className="font-serif text-base text-[#AAA] mb-6 leading-relaxed">
                      Entenda a psicologia das compras corporativas, os ciclos de venda complexos e como se posicionar como uma autoridade indiscutível no seu nicho.
                    </p>
                    <ul className="flex flex-col gap-4 text-sm text-[#888]">
                      <li className="flex items-center gap-4 uppercase font-bold text-[11px] tracking-wider"><div className="w-2 h-2 rounded-sm bg-[#C6FF00]"></div>O novo comprador B2B</li>
                      <li className="flex items-center gap-4 uppercase font-bold text-[11px] tracking-wider"><div className="w-2 h-2 rounded-sm bg-[#C6FF00]"></div>Mapeamento de stakeholders</li>
                      <li className="flex items-center gap-4 uppercase font-bold text-[11px] tracking-wider"><div className="w-2 h-2 rounded-sm bg-[#C6FF00]"></div>Posicionamento de valor</li>
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
