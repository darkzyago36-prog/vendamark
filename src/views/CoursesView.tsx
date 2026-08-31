import React from 'react';
import { Icons } from '../components/Icons';
import { COURSES, ViewState } from '../data';

interface CoursesViewProps {
  onNavigate: (view: ViewState) => void;
}

export default function CoursesView({ onNavigate }: CoursesViewProps) {
  return (
    <div className="w-full">
      {/* Header Banner */}
      <div className="w-full bg-[#0C0C0C] pt-24 pb-32 border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-serif italic text-4xl text-[#C6FF00] leading-none">02.</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black">
              Acervo de Conteúdo
            </span>
          </div>
          <h1 className="text-[64px] lg:text-[80px] font-bold leading-[0.85] tracking-tighter uppercase mb-6 text-center">
            Explore o <br />
            <span className="text-[#C6FF00] font-serif italic normal-case tracking-normal">Conhecimento</span>
          </h1>
          <p className="font-serif text-lg leading-relaxed text-[#AAA] max-w-2xl text-center">
            Desenvolva suas habilidades em vendas, marketing e gestão com os melhores especialistas do mercado.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row gap-12 -mt-12 relative z-20">
        
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-8 mt-12">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black border-b border-[#222] pb-4">
                Categorias
              </label>
              {['Todos os Cursos', 'Vendas B2B', 'Marketing Digital', 'Gestão Financeira'].map((cat, i) => (
                <label key={cat} className="flex items-center justify-between cursor-pointer group border-b border-[#222] pb-4">
                  <span className={`text-xs font-medium transition-colors ${i === 0 ? 'text-white' : 'text-[#888] group-hover:text-white'}`}>
                    {cat}
                  </span>
                  <div className={`w-4 h-4 rounded-sm border ${i === 0 ? 'bg-[#C6FF00] border-[#C6FF00]' : 'bg-[#151515] border-[#333]'}`}></div>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Course Grid */}
        <div className="flex-1 mt-12">
          <div className="flex justify-between items-center mb-8 border-b border-[#222] pb-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-black">Mostrando {COURSES.length} cursos</span>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#888] font-bold">
              Mais Relevantes
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {COURSES.map((course) => (
              <article 
                key={course.id}
                onClick={() => onNavigate('course-detail')}
                className="bg-[#151515] border border-[#222] group hover:border-[#333] cursor-pointer flex flex-col h-full transition-colors relative"
              >
                <div className="absolute top-4 right-4 z-10">
                   <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white bg-[#0C0C0C]/50 backdrop-blur-md">→</div>
                </div>
                <div className="relative h-56 w-full overflow-hidden border-b border-[#222]">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  />
                  <div className="absolute bottom-4 left-4 flex flex-col gap-2">
                    <span className="text-[9px] uppercase tracking-widest text-[#C6FF00] font-bold bg-[#0C0C0C]/80 px-3 py-1.5">{course.category}</span>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="font-serif italic text-2xl mb-4 text-white">{course.title}</h3>
                  <p className="text-[#888] font-serif text-sm leading-relaxed mb-8 flex-1 line-clamp-3">{course.description}</p>
                  
                  <div className="flex items-center justify-between border-t border-[#222] pt-6 mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-[#555] uppercase font-bold tracking-widest mb-1">Instrutor</span>
                      <span className="text-xs text-white font-medium">{course.instructor}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[9px] text-[#555] uppercase font-bold tracking-widest mb-1">Valor</span>
                      <span className="font-serif italic text-lg text-white">R$ {course.price}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
