import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  PAIN_POINTS, 
  BENEFITS, 
  REASONS_TO_CHOOSE, 
  AGENCY_STATS, 
  PORTFOLIO_PROJECTS, 
  TESTIMONIALS 
} from "./data";
import Navbar from "./components/Navbar";
import SuccessModal from "./components/SuccessModal";
import * as Icons from "lucide-react";
import { 
  ArrowRight, 
  CheckCircle, 
  HelpCircle, 
  Instagram, 
  Linkedin, 
  MessageSquare, 
  PhoneCall, 
  Quote, 
  Send, 
  Sparkles, 
  Star, 
  TrendingUp, 
  Check 
} from "lucide-react";

export default function App() {
  // Main Lead Submission states
  const [formData, setFormData] = useState({
    nome: "",
    empresa: "",
    whatsapp: "",
    email: "",
    tipoProjeto: "",
    mensagem: ""
  });

  // Success Modal states
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [submittedLeadData, setSubmittedLeadData] = useState({
    nome: "",
    empresa: "",
    whatsapp: "",
    tipoProjeto: "",
    mensagem: "",
    totalEstimado: 0
  });

  // Interactive state: active clicked pain card (expand to see cure)
  const [activePainId, setActivePainId] = useState<string | null>("pain-1");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.empresa || !formData.whatsapp) {
      alert("Por favor, preencha os campos obrigatórios (*)");
      return;
    }

    const leadInfo = {
      nome: formData.nome,
      empresa: formData.empresa,
      whatsapp: formData.whatsapp,
      tipoProjeto: formData.tipoProjeto || "Site Customizado Premium",
      mensagem: formData.mensagem || "Orçamento solicitado via formulário direto.",
      totalEstimado: 0
    };

    setSubmittedLeadData(leadInfo);
    setIsSuccessOpen(true);

    // Reset Form
    setFormData({
      nome: "",
      empresa: "",
      whatsapp: "",
      email: "",
      tipoProjeto: "",
      mensagem: ""
    });
  };

  const handleScrollToSection = (id: string) => {
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Form selected project type modifier if changed by dropdown manually
  const handleFormSelectProjectType = (type: string) => {
    setFormData(prev => ({
      ...prev,
      tipoProjeto: type
    }));
  };

  return (
    <div className="relative min-h-screen bg-brand-bg text-slate-100 overflow-x-hidden selection:bg-brand-cyan selection:text-brand-darker">
      {/* Dynamic Grid Overlay & ambient background gradients */}
      <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-[1800px] right-1/4 w-[600px] h-[600px] bg-brand-premium-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[800px] left-1/3 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />

      {/* Modern sticky Navbar */}
      <Navbar />

      {/* --- SECTION 1: HERO CONTAINER --- */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center max-w-4xl space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] md:leading-[1.15]"
          >
            Seu negócio merece um site que gere{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-blue-400 to-white text-glow-cyan">
              clientes, autoridade e vendas
            </span>{" "}
            todos os dias.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-sans font-normal"
          >
            Criamos sites modernos, rápidos e estratégicos para empresas que desejam aumentar sua presença online, transmitir confiança e conquistar mais clientes.
          </motion.p>

          {/* Action buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => handleScrollToSection("#calculator-intro")}
              className="w-full sm:w-auto bg-brand-cyan text-brand-darker font-display font-bold text-sm px-8 py-4 rounded-xl cursor-pointer hover:shadow-[0_0_25px_rgba(0,217,255,0.5)] transition-all duration-300 flex items-center justify-center relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-12 group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
              Solicitar Orçamento
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
            
            <a
              href="https://wa.me/5541999990000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-slate-900/60 border border-brand-cyan/20 px-8 py-4 rounded-xl text-sm font-display font-medium text-slate-300 hover:text-white hover:border-brand-cyan/60 hover:bg-slate-900 transition-all duration-350 flex items-center justify-center space-x-2"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>Falar no WhatsApp</span>
            </a>
          </motion.div>
        </div>
      </section>


      {/* --- SECTION 2: SOLUÇÕES DIGITAIS DE ALTO PADRÃO (MERGED PAIN & BENEFIT CONTAINERS) --- */}
      <section id="solucoes" className="py-20 md:py-28 border-t border-brand-cyan/10 bg-brand-darker/30 relative">
        <div className="absolute inset-0 tech-grid-dots opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
            <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block">
              Nossas Soluções Estratégicas
            </span>
            <h2 className="font-display font-bold text-2xl md:text-4xl text-white tracking-tight">
              A Engenharia Perfeita para Eliminar Gargalos e Multiplicar Resultados
            </h2>
            <p className="text-sm text-slate-400 font-sans leading-relaxed">
              Mapeamos os problemas de presença digital que drenam seu faturamento e os transformamos em canais altamente lucrativos através de ativos digitais de alto nível.
            </p>
          </div>

          {/* Sub-section A: Diagnóstico de Dores do Negócio */}
          <div className="mb-24">
            <div className="max-w-3xl mx-auto text-center space-y-2 mb-12">
              <span className="text-[9px] font-mono text-amber-500 uppercase tracking-widest block">Fase 1: Diagnóstico de Desafios</span>
              <h3 className="font-display font-bold text-xl md:text-2xl text-white tracking-tight font-sans">
                Sua marca está perdendo espaço real para concorrentes amadores?
              </h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-2xl mx-auto">
                Depender unicamente de indicação ou de posts que desaparecem no Instagram gera faturamento instável. Veja se sua empresa sofre com algum destes problemas e como curamos cada um deles:
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Pain Points selector List */}
              <div className="lg:col-span-6 space-y-3">
                {PAIN_POINTS.map((pain) => {
                  const isActive = activePainId === pain.id;
                  return (
                    <button
                      key={pain.id}
                      onClick={() => setActivePainId(pain.id)}
                      className={`w-full p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 flex items-start space-x-3.5 relative overflow-hidden group ${
                        isActive 
                          ? "bg-brand-premium-blue/40 border-brand-cyan glow-cyan-subtle" 
                          : "bg-slate-900/30 border-slate-800 hover:border-slate-700/80 hover:bg-slate-900/50"
                      }`}
                    >
                      <div className={`p-2 rounded-xl shrink-0 ${isActive ? "bg-brand-cyan text-brand-darker text-glow-cyan" : "bg-slate-900 text-slate-400"}`}>
                        <HelpCircle className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className={`text-sm md:text-base font-semibold tracking-tight ${isActive ? "text-white" : "text-slate-200 group-hover:text-white"}`}>
                          {pain.question}
                        </h4>
                        <p className="text-xs text-slate-400 line-clamp-1">
                          {pain.description}
                        </p>
                      </div>
                      {isActive && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-cyan hidden sm:block">
                          <ArrowRight className="w-4 h-4 animate-bounce-horizontal" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Dynamic Deep-dive Copy solution box */}
              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  {activePainId && (() => {
                    const currentPain = PAIN_POINTS.find(p => p.id === activePainId);
                    if (!currentPain) return null;
                    return (
                      <motion.div
                        key={currentPain.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="bg-brand-premium-blue/20 rounded-2xl border border-brand-cyan/15 p-6 md:p-8 space-y-6 relative overflow-hidden"
                      >
                        {/* Neon mesh */}
                        <div className="absolute -right-20 -bottom-20 w-48 h-48 bg-brand-cyan/5 rounded-full blur-2xl pointer-events-none" />

                        <div className="space-y-2">
                          <span className="text-[9px] font-mono text-amber-500 uppercase tracking-widest block">O Sintoma</span>
                          <h3 className="font-display font-medium text-lg text-white">
                            "{currentPain.question}"
                          </h3>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {currentPain.description}
                          </p>
                        </div>

                        <div className="space-y-2 bg-[#0d2235]/40 p-4 rounded-xl border border-red-500/10">
                          <span className="text-[9px] font-mono text-red-400 uppercase tracking-widest block font-medium">A Consequência Gravíssima</span>
                          <p className="text-xs text-slate-300 leading-normal">
                            {currentPain.consequence}
                          </p>
                        </div>

                        <div className="space-y-2 bg-brand-cyan/5 p-4 rounded-xl border border-brand-cyan/25">
                          <span className="text-[9px] font-mono text-brand-cyan uppercase tracking-widest block font-medium">Como a Carta Digital cura</span>
                          <p className="text-xs text-white leading-normal font-medium">
                            {currentPain.cure}
                          </p>
                        </div>

                        <button
                          onClick={() => handleScrollToSection("#calculator-intro")}
                          className="w-full py-3 bg-brand-cyan text-brand-darker font-display font-bold text-xs rounded-xl hover:shadow-[0_0_15px_rgba(0,217,255,0.3)] transition cursor-pointer flex items-center justify-center space-x-1.5"
                        >
                          <span>Quero curar esse problema hoje</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    );
                  })()}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Sub-section B: Benefícios Reais do Ativo Digital */}
          <div>
            <div className="max-w-3xl mx-auto text-center space-y-2 mb-12">
              <span className="text-[9px] font-mono text-brand-cyan uppercase tracking-widest block">Fase 2: Retornos Estáveis & Ativos</span>
              <h3 className="font-display font-bold text-xl md:text-2xl text-white tracking-tight font-sans">
                Os Benefícios Reais ao Investir em um Site Profissional de Alto Padrão
              </h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-2xl mx-auto">
                Não vendemos apenas pixels na tela. Construímos canais robustos que trazem prestígio comercial, novos clientes recorrentes e crescimento sistemático.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {BENEFITS.map((benefit, idx) => (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-brand-darker/40 border border-brand-cyan/10 hover:border-brand-cyan/35 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-3xl font-display font-bold text-slate-700 font-mono group-hover:text-brand-cyan/50 transition">
                        0{idx + 1}
                      </span>
                      <div className="px-3 py-1 bg-brand-cyan/5 text-brand-cyan border border-brand-cyan/15 rounded-full text-[9px] font-mono group-hover:bg-brand-cyan group-hover:text-brand-darker transition-colors duration-300">
                        Entregável Ativo
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-white tracking-tight leading-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-normal">
                      {benefit.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-900 flex justify-between items-center bg-brand-premium-blue/10 rounded-lg p-3">
                    <div>
                      <span className="text-[7px] font-mono text-slate-400 block uppercase tracking-widest">{benefit.metricLabel}</span>
                      <span className="text-base font-bold text-white font-display text-glow-cyan">{benefit.stat}</span>
                    </div>
                    <CheckCircle className="w-5 h-5 text-brand-cyan/80 group-hover:scale-110 transition" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>


      {/* --- SECTION 4: POR QUE ESCOLHER A CARTA DIGITAL? (DIFERENCIAIS & NÚMEROS) --- */}
      <section id="diferenciais" className="py-20 md:py-28 border-t border-brand-cyan/10 bg-brand-darker/60 relative">
        <div className="absolute inset-0 tech-grid opacity-15 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block">
                Por Que Escolher a Carta Digital?
              </span>
              <h2 className="font-display font-bold text-2xl md:text-4xl text-white tracking-tight">
                Engenharia de Conversão combinada com Design Visionário.
              </h2>
              <p className="text-sm text-slate-400 font-sans max-w-2xl leading-relaxed">
                Nossos projetos são criados do absoluto zero por especialistas em experiência de usuário (UX) e copywriting. Nós não usamos templates saturados ou código mal otimizado.
              </p>
            </div>
            
            {/* Big floating conversion numbers badge */}
            <div className="lg:col-span-4 bg-brand-premium-blue/40 border border-brand-cyan/15 rounded-2xl p-5 text-center flex flex-col justify-center relative overflow-hidden">
              <span className="text-[9px] font-mono text-brand-cyan tracking-widest uppercase">MÉTRICA DE VALIDAÇÃO</span>
              <span className="text-3xl font-display font-black text-white mt-1 text-glow-cyan">99.8%</span>
              <span className="text-[11px] text-slate-300">De Aprovação com Retorno Comercial Imediato</span>
            </div>
          </div>

          {/* Grid of Differentials */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REASONS_TO_CHOOSE.map((reason, idx) => {
              // Retrieve matching icon from lucide dynamically
              const IconComp = Icons[reason.iconName as keyof typeof Icons] || Icons.Cpu;
              return (
                <div
                  key={reason.id}
                  className="bg-slate-900/30 border border-slate-800/80 hover:border-brand-cyan/30 rounded-2xl p-5 transition-all duration-300 flex items-start space-x-4 group"
                >
                  <div className="p-3 bg-brand-premium-blue/60 group-hover:bg-brand-cyan group-hover:text-brand-darker transition duration-300 border border-brand-cyan/10 rounded-xl text-brand-cyan">
                    <IconComp className="w-5 h-5 shrink-0" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-sm md:text-base font-bold text-white tracking-tight">
                      {reason.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      {reason.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Animated/Beautiful metrics counters row */}
          <div className="mt-16 pt-12 border-t border-slate-900 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {AGENCY_STATS.map((stat, idx) => (
              <div key={idx} className="text-center md:text-left space-y-1">
                <span className="text-2xl md:text-4xl font-display font-bold text-white tracking-tight block text-glow-cyan">
                  {stat.value}
                </span>
                <span className="text-xs font-mono text-brand-cyan block">
                  {stat.suffix}
                </span>
                <span className="text-[10px] text-slate-500 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* --- SECTION 5: PORTFÓLIO (RICH DESIGN SHOWCASE) --- */}
      <section id="portfolio" className="py-20 md:py-28 border-t border-brand-cyan/10 relative">
        <div className="absolute inset-0 tech-grid-dots opacity-5 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block animate-pulse">
              Portfólio Secreto Carta Digital
            </span>
            <h2 className="font-display font-bold text-2xl md:text-4xl text-white tracking-tight">
              A vitrine que transforma visibilidade em autoridade comercial.
            </h2>
            <p className="text-sm text-slate-400">
              Explore projetos de alto nível criados cirurgicamente de acordo com as necessidades específicas de cada mercado e nicho profissional.
            </p>
          </div>

          {/* Filtered Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {PORTFOLIO_PROJECTS.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="bg-[#051320] border border-brand-cyan/10 hover:border-brand-cyan/35 rounded-2xl overflow-hidden flex flex-col justify-between group transition-glow"
                >
                  <div className="p-5 flex flex-col justify-between space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest">
                        {project.tag}
                      </span>
                      <span className="text-[9px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded-full">
                        Ativo 2026
                      </span>
                    </div>

                    <div className="relative aspect-video rounded-xl overflow-hidden border border-white/5 shadow-inner">
                      {/* Stylized Simulated Page Screenshot within Portfolio Container */}
                      <div 
                        className="absolute inset-0 p-4 pt-6 flex flex-col justify-between text-left select-none text-[8px]" 
                        style={{ backgroundColor: project.mainColor }}
                      >
                        <div className="flex justify-between items-center border-b border-white/5 pb-2">
                          <span className="font-semibold text-white tracking-widest uppercase">{project.mockupDesktopTitle.split(" ")[0]}</span>
                          <span className="text-white/60 text-[6px]">ON DE SERVIDOR</span>
                        </div>
                        <div className="my-auto space-y-1 max-w-[200px]">
                          <div className="h-2 w-12 bg-brand-cyan/60 rounded" />
                          <div className="text-[10px] font-bold text-white line-clamp-2 md:text-[11px] leading-tight">
                            {project.mockupDesktopTitle}
                          </div>
                          <div className="h-1.5 w-full bg-white/10 rounded" />
                        </div>
                        <div className="flex justify-between items-center bg-black/30 p-1.5 rounded border border-white/5">
                          <span className="text-emerald-400 font-bold text-[7px]">{project.impact.split(" ")[0]} Crescimento</span>
                          <span className="bg-white/20 px-1 rounded flex items-center gap-0.5 text-white text-[5px]">★ 5.0</span>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-white tracking-tight leading-tight group-hover:text-brand-cyan transition pt-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      {project.description}
                    </p>

                    {/* Features list inside product layout */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.features.map((feat, fIdx) => (
                        <span key={fIdx} className="text-[9px] bg-brand-premium-blue/45 text-slate-350 border border-brand-cyan/5 px-2 py-0.5 rounded font-mono">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 pt-0 mt-2">
                    <div className="bg-[#030c14] border border-white/5 p-3 rounded-xl mb-4 text-left">
                      <span className="text-[8px] font-mono text-amber-500 uppercase block tracking-wider">RESULTADO EM VENDAS</span>
                      <p className="text-xs font-semibold text-slate-200 mt-0.5 leading-tight">
                        {project.impact}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        // Prefill some fields in Form based on similar request!
                        setFormData(prev => ({
                          ...prev,
                          tipoProjeto: project.tag,
                          mensagem: `Gostaria de solicitar um orçamento para um projeto premium similar ao '${project.title}' (${project.tag}).`
                        }));
                        handleScrollToSection("#orcamento");
                      }}
                      className="w-full py-3 bg-brand-premium-blue/40 border border-brand-cyan/15 hover:border-brand-cyan text-xs text-slate-300 hover:text-white rounded-xl transition cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <span>Solicitar Projeto Similar</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>


      {/* --- SECTION 6: DEPOIMENTOS (TRUST TESTIMONIALS) --- */}
      <section id="depoimentos" className="py-20 md:py-28 border-t border-brand-cyan/10 bg-brand-darker/50 relative">
        <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block">
              Gatilho de Prova Social & Sucesso
            </span>
            <h2 className="font-display font-bold text-2xl md:text-4xl text-white tracking-tight">
              O que dizem os empresários que mudaram de patamar online
            </h2>
            <p className="text-sm text-slate-400 font-sans">
              Mais do que palavras gentis, estes depoimentos trazem dados financeiros reais de aumento de leads e faturamento mensal gerados através de nossa metodologia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((test) => (
              <div
                key={test.id}
                className="bg-[#051320] border border-slate-800/80 hover:border-brand-cyan/20 p-6 md:p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 relative overflow-hidden group"
              >
                {/* Visual quote icon in container watermark */}
                <div className="absolute top-2 right-4 text-slate-900 group-hover:text-slate-850 transition pointer-events-none">
                  <Quote className="w-24 h-24 stroke-[1]" />
                </div>

                <div className="space-y-4 relative z-10 text-left">
                  <div className="flex items-center space-x-1.5 text-amber-500">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>

                  <p className="text-xs md:text-sm text-slate-350 italic font-sans leading-relaxed">
                    "{test.quote}"
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-900 flex flex-col sm:flex-row justify-between sm:items-center gap-4 relative z-10 text-left">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-cyan/20 to-brand-premium-blue/90 flex items-center justify-center border border-brand-cyan/25 font-display font-medium text-white text-xs">
                      {test.name.split(" ").slice(-1)[0][0]}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white leading-none">{test.name}</h4>
                      <span className="text-[10px] text-slate-500 mt-1 block">{test.role} na {test.company}</span>
                    </div>
                  </div>

                  <div className="bg-brand-cyan/10 border border-brand-cyan/20 px-3.5 py-1.5 rounded-lg flex items-center space-x-2 shrink-0">
                    <TrendingUp className="w-3.5 h-3.5 text-brand-cyan" />
                    <div>
                      <span className="text-[7.5px] font-mono text-slate-400 block uppercase leading-none">Crescimento</span>
                      <span className="text-[10px] font-bold text-white font-mono leading-none">{test.growth}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* --- SECTION 7: CTA ESTRATÉGICO --- */}
      <section className="py-20 md:py-24 border-t border-brand-cyan/10 relative overflow-hidden bg-gradient-to-b from-brand-bg to-brand-darker">
        {/* Glow neon radial spots */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block font-bold">
            Decisão de Mercado Urgente
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight leading-tight max-w-3xl mx-auto">
            "Seu concorrente já está online. A pergunta é: sua empresa também está?"
          </h2>
          <p className="text-sm md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Tenha um site profissional que trabalhe para sua empresa 24 horas por dia, 7 dias por semana. Não adie as vendas que você poderia estar fechando hoje mesmo.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={() => handleScrollToSection("#calculator-intro")}
              className="w-full sm:w-auto bg-brand-cyan text-brand-darker font-display font-bold text-sm px-8 py-4 rounded-xl cursor-pointer hover:shadow-[0_0_20px_rgba(0,217,255,0.4)] transition-all flex items-center justify-center group"
            >
              Quero meu site profissional
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <a
              href="https://wa.me/5541999990000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 border border-brand-cyan/20 bg-slate-900/40 hover:bg-slate-950 text-xs text-slate-350 hover:text-white rounded-xl transition duration-300 flex items-center justify-center font-mono"
            >
              <MessageSquare className="w-4 h-4 mr-2 text-[#25D366]" />
              Falar no WhatsApp Imediatamente
            </a>
          </div>
        </div>
      </section>


      {/* --- SECTION 8: SOLICITAR ORÇAMENTO (CONTACT FORM) --- */}
      <section id="calculator-intro" className="py-20 md:py-28 border-t border-brand-cyan/10 bg-brand-darker/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block">
              Contato Estratégico
            </span>
            <h2 className="font-display font-bold text-2xl md:text-4xl text-white tracking-tight">
              Solicitar Orçamento Executivo
            </h2>
            <p className="text-sm text-slate-400">
              Preencha os campos abaixo de maneira rápida. Receba contato técnico com um plano conceitual preliminar gratuito para sua empresa.
            </p>
          </div>

          {/* Core Captcha / Direct Capture Form */}
          <div id="orcamento" className="max-w-3xl mx-auto bg-gradient-to-br from-brand-premium-blue/30 to-brand-darker rounded-2xl border border-brand-cyan/15 p-6 md:p-10 relative">
            <div className="absolute inset-0 tech-grid-dots opacity-20 pointer-events-none" />
            
            <form id="orcamento-form" onSubmit={handleFormSubmit} className="space-y-6 relative z-10 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 block">Seu Nome *</label>
                  <input
                    type="text"
                    name="nome"
                    required
                    value={formData.nome}
                    onChange={handleInputChange}
                    placeholder="Ex: Dr. Roberto Nogueira"
                    className="w-full bg-[#051320] border border-slate-800 focus:border-brand-cyan rounded-xl px-4 py-3 text-xs outline-none text-white focus:shadow-[0_0_10px_rgba(0,217,255,0.1)] transition"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 block">Sua Empresa / Nicho *</label>
                  <input
                    type="text"
                    name="empresa"
                    required
                    value={formData.empresa}
                    onChange={handleInputChange}
                    placeholder="Ex: Clínica Inovare Odontologia"
                    className="w-full bg-[#051320] border border-slate-800 focus:border-brand-cyan rounded-xl px-4 py-3 text-xs outline-none text-white focus:shadow-[0_0_10px_rgba(0,217,255,0.1)] transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 block">WhatsApp com DDD *</label>
                  <input
                    type="text"
                    name="whatsapp"
                    required
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    placeholder="Ex: (41) 99999-0000"
                    className="w-full bg-[#051320] border border-slate-800 focus:border-brand-cyan rounded-xl px-4 py-3 text-xs outline-none text-white focus:shadow-[0_0_10px_rgba(0,217,255,0.1)] transition py-3"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 block">E-mail Corporativo</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Ex: administrativo@suaclinica.com.br"
                    className="w-full bg-[#051320] border border-slate-800 focus:border-brand-cyan rounded-xl px-4 py-3 text-xs outline-none text-white focus:shadow-[0_0_10px_rgba(0,217,255,0.1)] transition"
                  />
                </div>
              </div>

              {/* Form Project Selected display option */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300 block">Tipo de Projeto Desejado</label>
                <select
                  name="tipoProjeto"
                  value={formData.tipoProjeto}
                  onChange={handleInputChange}
                  className="w-full bg-[#051320] border border-slate-800 focus:border-brand-cyan rounded-xl px-4 py-3 text-xs outline-none text-white"
                >
                  <option value="">Selecione o tipo de site</option>
                  <option value="Landing Page de Alta Conversão">Landing Page de Alta Conversão</option>
                  <option value="Site Institucional Completo">Site Institucional Completo</option>
                  <option value="Site Portfólio / Premium">Site Portfólio / Premium</option>
                  <option value="E-commerce / Loja Virtual">E-commerce / Loja Virtual</option>
                  <option value="Portal customizado">Portal customizado / Outro</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300 block">Conte-nos sobre o negócio ou objetivos</label>
                <textarea
                  name="mensagem"
                  rows={4}
                  value={formData.mensagem}
                  onChange={handleInputChange}
                  placeholder="Ex: Preciso de um site rápido para captar clientes qualificados que buscam tratamento pelo Google e que me chamem diretamente no meu WhatsApp comercial."
                  className="w-full bg-[#051320] border border-slate-800 focus:border-brand-cyan rounded-xl p-4 text-xs outline-none text-white focus:shadow-[0_0_10px_rgba(0,217,255,0.1)] transition resize-none leading-normal"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-brand-cyan text-brand-darker font-display font-bold text-xs py-4 px-8 rounded-xl cursor-pointer hover:shadow-[0_0_20px_rgba(0,217,255,0.4)] transition-all flex items-center justify-center text-glow-cyan shrink-0"
                >
                  Solicitar orçamento agora
                  <Send className="w-3.5 h-3.5 ml-2" />
                </button>
                <p className="text-[10px] text-slate-500 text-center sm:text-left">
                  Ao clicar, seus dados serão processados de acordo com a LGPD e um especialista técnico chamará você no WhatsApp da sua empresa em menos de 1 hora comercial.
                </p>
              </div>
            </form>
          </div>

        </div>
      </section>


      {/* --- SECTION 9: RODAPÉ (MINIMAL FOOTER) --- */}
      <footer className="py-12 border-t border-slate-900 bg-brand-darker relative text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5 group">
              <div className="w-8 h-8 flex items-center justify-center relative">
                <svg 
                  className="w-full h-full text-brand-cyan drop-shadow-[0_0_8px_rgba(0,217,255,0.3)]" 
                  viewBox="0 0 32 32" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="logo-gradient-footer" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00D9FF" />
                      <stop offset="100%" stopColor="#0B3C5D" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="5" width="28" height="22" rx="6" fill="url(#logo-gradient-footer)" fillOpacity="0.1" stroke="url(#logo-gradient-footer)" strokeWidth="1.5" />
                  <path d="M4 8L16 17L28 8" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 24L12 16.5" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
                  <path d="M28 24L20 16.5" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
                  <path d="M12 11H20" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5" />
                  <path d="M14 14H18" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5" />
                </svg>
              </div>
              <span className="font-display font-bold text-sm tracking-tight text-white">
                Carta <span className="font-semibold text-brand-cyan">Digital</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 font-sans max-w-sm leading-normal">
              Especialistas em desenvolvimento de sites ultra-rápidos de altíssima performance visual, focados em captar mais contatos qualificados e transformar cliques em faturamento.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">Contato & Atendimento</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full mr-2" />
                Comercial: comercial@cartadigitallp.com.br
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full mr-2" />
                WhatsApp: (41) 99999-0000
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full mr-2" />
                Atendimento Nacional das 08h às 18h
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">Links Rápidos</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-slate-400 hover:text-brand-cyan text-left">Início</button>
              <button onClick={() => handleScrollToSection("#solucoes")} className="text-slate-400 hover:text-brand-cyan text-left">Soluções</button>
              <button onClick={() => handleScrollToSection("#diferenciais")} className="text-slate-400 hover:text-brand-cyan text-left">Diferenciais</button>
              <button onClick={() => handleScrollToSection("#portfolio")} className="text-slate-400 hover:text-brand-cyan text-left">Portfólio</button>
              <button onClick={() => handleScrollToSection("#depoimentos")} className="text-slate-400 hover:text-brand-cyan text-left">Depoimentos</button>
              <button onClick={() => handleScrollToSection("#orcamento")} className="text-slate-400 hover:text-brand-cyan text-left">Formulário</button>
            </div>
            <div className="flex space-x-3 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-1.5 bg-[#051320] border border-slate-800 rounded-lg hover:text-brand-cyan transition text-slate-400">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-1.5 bg-[#051320] border border-slate-800 rounded-lg hover:text-brand-cyan transition text-slate-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://wa.me/5541999990000" target="_blank" rel="noreferrer" className="p-1.5 bg-[#051320] border border-slate-800 rounded-lg hover:text-brand-cyan transition text-slate-400">
                <PhoneCall className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Carta Digital. Todos os direitos reservados. CNPJ: 45.120.300/0001-99.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:underline">Políticas de Privacidade</a>
            <a href="#" className="hover:underline">Termos de Uso</a>
          </div>
        </div>
      </footer>

      {/* Polish interactive check-out Success modal overlay */}
      <SuccessModal 
        isOpen={isSuccessOpen} 
        onClose={() => setIsSuccessOpen(false)} 
        leadData={submittedLeadData} 
      />
    </div>
  );
}
