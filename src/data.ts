export type ViewState = 'home' | 'courses' | 'about' | 'contact' | 'course-detail';

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  rating: number;
  category: string;
  image: string;
}

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Master em Vendas B2B: Fechando Grandes Negócios',
    description: 'Estratégias avançadas de negociação e fechamento para o mercado corporativo.',
    instructor: 'Roberto Carlos',
    price: 997,
    rating: 4.9,
    category: 'Vendas B2B',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=1632'
  },
  {
    id: '2',
    title: 'Marketing Digital de Performance 360º',
    description: 'Domine tráfego pago, SEO, e automação para escalar suas vendas online.',
    instructor: 'Ana Silva',
    price: 797,
    rating: 4.8,
    category: 'Marketing Digital',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426'
  },
  {
    id: '3',
    title: 'Gestão Financeira Descomplicada para Empreendedores',
    description: 'Aprenda a estruturar o fluxo de caixa, precificar produtos e garantir a saúde financeira.',
    instructor: 'Marcos Paulo',
    price: 547,
    rating: 5.0,
    category: 'Gestão Financeira',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070'
  }
];
