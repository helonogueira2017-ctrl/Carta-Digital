export interface PainPoint {
  id: string;
  question: string;
  description: string;
  consequence: string;
  cure: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  stat: string;
  metricLabel: string;
}

export interface ReasonToChoose {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  tag: string;
  description: string;
  impact: string;
  mainColor: string;
  secondaryColor: string;
  mockupDesktopTitle: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  growth: string;
  rating: number;
}

export const PAIN_POINTS: PainPoint[] = [
  {
    id: "pain-1",
    question: "Sua empresa não aparece no Google?",
    description: "Quem não é visto, não é lembrado. Todos os dias, centenas de potenciais clientes buscam pelos seus serviços no Google e acabam fechando com seus concorrentes.",
    consequence: "Sua empresa permanece invisível no momento mais quente de decisão de compra.",
    cure: "Criamos sites com arquitetura SEO otimizada para posicionar sua marca nas primeiras páginas."
  },
  {
    id: "pain-2",
    question: "Você perde clientes por não transmitir confiança?",
    description: "Um site amador, lento ou inexistente passa a mensagem de que sua empresa não é profissional ou está desatualizada.",
    consequence: "Os clientes em potencial desistem de entrar em contato e buscam opções mais consolidadas.",
    cure: "Desenvolvemos interfaces ultra-premium e limpas, inspiradas em gigantes do mercado como Stripe e Apple."
  },
  {
    id: "pain-3",
    question: "Seu Instagram sozinho não gera autoridade?",
    description: "Redes sociais são terrenos alugados. Seus posts somem no feed e você não tem o controle total da jornada do seu cliente.",
    consequence: "Dispersão do cliente e dependência exclusiva de algoritmos instáveis.",
    cure: "Centralizamos sua autoridade digital em um hub próprio de alta performance preparado para conversão."
  },
  {
    id: "pain-4",
    question: "Seus concorrentes parecem mais profissionais?",
    description: "Empresas com menos experiência que a sua estão cobrando mais caro e conquistando os melhores contratos simplesmente porque se apresentam melhor online.",
    consequence: "Você é obrigado a baixar seus preços para tentar competir por centavos.",
    cure: "Reposicionamos sua marca com design impecável para você competir por valor, e não por preço."
  },
  {
    id: "pain-5",
    question: "Você recebe poucos contatos e poucas vendas?",
    description: "As pessoas entram no seu site atual ou redes e saem sem fazer nenhuma ação porque o caminho não é claro ou persuasivo.",
    consequence: "Dinheiro desperdiçado em anúncios ou tráfego orgânico que não gera lead.",
    cure: "Implementamos funis de conversão cirúrgicos com gatilhos mentais e CTAs impossíveis de ignorar."
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: "benefit-1",
    title: "Presença Digital 24h",
    description: "Sua empresa aberta para negócios a qualquer hora do dia ou da noite, recebendo solicitações enquanto você dorme ou atende outros clientes.",
    stat: "100%",
    metricLabel: "Disponibilidade Ativa"
  },
  {
    id: "benefit-2",
    title: "Mais Contatos e Vendas",
    description: "Sites focados na jornada do usuário com botões de WhatsApp, ligações e formulários rápidos distribuídos de forma estratégica.",
    stat: "+340%",
    metricLabel: "Aumento Médio de Leads"
  },
  {
    id: "benefit-3",
    title: "Autoridade Instantânea",
    description: "Seu negócio é imediatamente percebido como líder do segmento. Transmita o profissionalismo que justifica cobrar mais pelo seu serviço.",
    stat: "10/10",
    metricLabel: "Percepção de Valor"
  },
  {
    id: "benefit-4",
    title: "Posicionamento no Google",
    description: "Estrutura limpa, palavras-chave selecionadas e carregamento instantâneo para que o algoritmo do Google ame e classifique bem o seu site.",
    stat: "Nº 1",
    metricLabel: "Foco em Busca Local"
  }
];

export const REASONS_TO_CHOOSE: ReasonToChoose[] = [
  {
    id: "reason-1",
    title: "Design Moderno e Estratégico",
    description: "Layouts exclusivos sob medida. Nada de templates prontos ou amadores. Criamos arte funcional de alto padrão.",
    iconName: "Palette"
  },
  {
    id: "reason-2",
    title: "Foco Total em Conversão",
    description: "Cada seção, imagem, palavra e botão é pensado estrategicamente com copy persuasivo para transformar visitas em dinheiro.",
    iconName: "TrendingUp"
  },
  {
    id: "reason-3",
    title: "Sites Ultra-Rápidos (SEO)",
    description: "Código limpo, imagens compactadas e otimização máxima de carregamento. Sites que abrem em menos de 1.2 segundos.",
    iconName: "Zap"
  },
  {
    id: "reason-4",
    title: "Integração Inteligente",
    description: "WhatsApp flutuante, acompanhamento de pixels (Meta, Google), ferramentas de e-mail marketing e CRMs de forma simplificada.",
    iconName: "Sliders"
  },
  {
    id: "reason-5",
    title: "Totalmente Administráveis",
    description: "Autonomia total. Você poderá atualizar textos, imagens e serviços sem depender de programador ou taxas mensais abusivas.",
    iconName: "Cpu"
  },
  {
    id: "reason-6",
    title: "Suporte e Consultoria Pós-Entrega",
    description: "Não sumimos após entregar o site. Oferecemos mentoria de uso, dicas de tráfego e suporte garantido para tirar suas dúvidas.",
    iconName: "ShieldCheck"
  }
];

export const AGENCY_STATS = [
  { label: "Projetos Entregues", value: "180+", suffix: "Sites Criados" },
  { label: "Clientes Atendidos", value: "150+", suffix: "Negócios Crescendo" },
  { label: "Satisfação dos Clientes", value: "99.8%", suffix: "Avaliações 5 Estrelas" },
  { label: "Aumento de Receita", value: "3.5x", suffix: "Retorno Médio" }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "proj-1",
    title: "Inovare - Clínica Premium de Odontologia",
    category: "Clinicas",
    tag: "Clínica Médica / Odonto",
    description: "A Inovare precisava passar a percepção de tratamentos de alto padrão (lentes de contato, implantes). Criamos uma landing page digna de hotel 5 estrelas que triplicou os agendamentos particulares.",
    impact: "+220% de consultas particulares agendadas no primeiro mês",
    mainColor: "#052E46",
    secondaryColor: "#00D9FF",
    mockupDesktopTitle: "Inovare Odontologia Estética",
    features: ["Agendamento Integrado", "Fotos de Alta Definição", "Depoimentos de Impacto", "SEO para Tráfego Local"]
  },
  {
    id: "proj-2",
    title: "Kozak & Associados - Advocacia Corporativa",
    category: "Advogados",
    tag: "Escritório de Advocacia",
    description: "Um escritório de advocacia tradicional de Curitiba que precisava captar clientes de grandes empresas nacionais. Layout sóbrio, requintado e extremamente persuasivo focado na resolução de litígios complexos.",
    impact: "+140% no recebimento de consultas jurídicas corporativas",
    mainColor: "#0B1520",
    secondaryColor: "#E2B13C",
    mockupDesktopTitle: "Kozak & Associados Advocacia",
    features: ["Áreas de Atuação Claras", "Botão WhatsApp Elegante", "Artigos de Autoridade", "Segurança LGPD Completa"]
  },
  {
    id: "proj-3",
    title: "Sabor & Brasa - Steakhouse e Eventos",
    category: "Restaurantes",
    tag: "Restaurantes / Gastronomia",
    description: "Site com menu digital interativo, sistema de reservas intuitivo e integração visual instigante com fotos profissionais dos pratos. Perfeito para captar reservas de jantares e eventos corporativos.",
    impact: "Redução de 40% nas filas de espera e +80 reservas semanais online",
    mainColor: "#1C0A00",
    secondaryColor: "#FF5E00",
    mockupDesktopTitle: "Sabor & Brasa Premium Grill",
    features: ["Cardápio Interativo", "Mapeamento Google Maps", "Reserva em 4 Cliques", "Visual Gastronômico Imersivo"]
  },
  {
    id: "proj-4",
    title: "Pedro Alencar - Engenharia Civil & Estruturas",
    category: "Prestadores",
    tag: "Engenharia Civil / Construtora",
    description: "O escritório do engenheiro Pedro Alencar precisava expor projetos de cálculo estrutural e acompanhamento de obras para construtoras de médio padrão. Criamos um portfólio rico em detalhes técnicos e captação direta de leads.",
    impact: "Aumento de 3.2x no fechamento de acompanhamentos de obras com grandes construtoras",
    mainColor: "#0F172A",
    secondaryColor: "#00D9FF",
    mockupDesktopTitle: "Pedro Alencar Engenharia Civil",
    features: ["Acompanhamento de Obras", "Cálculo Estrutural", "Solicitação de Visita Técnica", "Crea Ativo Valido"]
  },
  {
    id: "proj-5",
    title: "Vanguard - Plataforma Imobiliária",
    category: "Lojas",
    tag: "Lojas / Imobiliárias",
    description: "Uma imobiliária boutique focada em imóveis de luxo de frente para o mar. Um catálogo digital responsivo rápido, com filtros incríveis e apresentação multimídia impecável.",
    impact: "+180% de contatos qualificados para imóveis acima de R$ 2M",
    mainColor: "#0B111E",
    secondaryColor: "#E2E8F0",
    mockupDesktopTitle: "Vanguard High-End Properties",
    features: ["Filtros Avançados", "Imersão 3D Integrada", "Lead Scoring por WhatsApp", "Ficha Técnica Completa"]
  },
  {
    id: "proj-6",
    title: "Dra. Larissa Fernandes - Dermatologia",
    category: "Clinicas",
    tag: "Estética / Clínicas",
    description: "Site pessoal focado em procedimentos estéticos e rejuvenescimento. Criou uma ponte de confiança inabalável que eliminou as objeções sobre o valor do procedimento antes mesmo da primeira consulta.",
    impact: "Agenda lotada com 3 meses de antecedência e zero objeções de preço",
    mainColor: "#2D1E2F",
    secondaryColor: "#F4C2C2",
    mockupDesktopTitle: "Dra. Larissa Estética Avançada",
    features: ["Tratamentos Detalhados", "Antes & Depois Seguro", "Filtro de Dúvidas Práticas", "WhatsApp Direto da Médica"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Roberto Albuquerque",
    role: "Diretor Clínico",
    company: "Inovare Odontologia",
    quote: "Estávamos céticos quanto a ter um site novo, já que usávamos apenas o Instagram. A Carta Digital criou uma verdadeira obra de arte digital. No primeiro mês, o volume de pacientes particulares agendando pelo WhatsApp triplicou. O site paga a si mesmo todos os dias.",
    growth: "+220% em Consultas",
    rating: 5
  },
  {
    id: "test-2",
    name: "Dra. Patrícia Kozak",
    role: "Sócia-Fundadora",
    company: "Kozak & Associados",
    quote: "A autoridade que o nosso novo site transmite é sem igual. Clientes corporativos de grande porte comentam sobre a sofisticação da nossa página logo nas reuniões de fechamento. Consolidamos nosso valor no mercado nacional.",
    growth: "+140% Lead Corporativo",
    rating: 5
  },
  {
    id: "test-3",
    name: "Renato Silveira",
    role: "CEO e Fundador",
    company: "Sabor & Brasa",
    quote: "Antes, nossos clientes sofriam com menus lentos no PDF do Instagram. Agora eles têm uma experiência interativa fantástica. As pessoas reservam mesas direto de casa em minutos. Recomendo de olhos fechados!",
    growth: "+80 Reservas/Semana",
    rating: 5
  },
  {
    id: "test-4",
    name: "Eng. Pedro Alencar",
    role: "Diretor & Sócio Principal",
    company: "Alencar Engenharia",
    quote: "Nosso escritório fechava contratos apenas por indicações locais morosas. Com o novo site ultra-rápido focado em portfólio de obras que a Carta Digital desenvolveu, passamos a captar grandes construtoras e incorporadoras pelo Google de forma automatizada.",
    growth: "+185% de Demanda",
    rating: 5
  }
];

export interface ProjectCalcOption {
  id: string;
  name: string;
  basePrice: number;
  description: string;
}

export const CALC_PROJECT_TYPES: ProjectCalcOption[] = [
  { id: "landing", name: "Landing Page de Alta Conversão", basePrice: 1800, description: "Página única focada 100% em vender um produto ou captar contatos para um serviço." },
  { id: "institucional", name: "Site Institucional Completo", basePrice: 2800, description: "Sua empresa com múltiplas páginas de serviços, história, blog e contatos detalhados." },
  { id: "portfolio", name: "Site Portfólio / Premium", basePrice: 2500, description: "Perfeito para profissionais autônomos, médicos ou escritórios que exigem design de altíssimo impacto visual." },
  { id: "ecommerce", name: "E-commerce / Loja Virtual", basePrice: 4500, description: "Plataforma completa de vendas online com pagamentos, frete, estoque e segurança criptografada." }
];

export const CALC_ADDITIONAL_FEATURES = [
  { id: "seo", name: "SEO Profissional Avançado", price: 600, description: "Estudo de palavras-chave, otimização de headings e cadastro no Google Console." },
  { id: "copy", name: "Copywriting de Elite (Textos de Venda)", price: 500, description: "Redação de todos os textos focada em copywriting emocional e persuasivo com foco em vendas." },
  { id: "whats", name: "Funil WhatsApp + CRM tracker", price: 350, description: "Integração inteligente com disparadores, rastreamento de eventos e botão flutuante personalizado." },
  { id: "security", name: "Criptografia & Velocidade Extrema", price: 400, description: "Selo SSL, CDN internacional Cloudflare e compactação extrema para velocidade abaixo de 1 segundo." },
  { id: "blog", name: "Sistema de Blog Integrado", price: 500, description: "Painel dinâmico amigável para você postar artigos de forma fácil e aumentar seu alcance orgânico." }
];
