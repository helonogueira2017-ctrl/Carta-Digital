import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Monitor, Phone, Smartphone, Sparkles, Star, TrendingUp, Users } from "lucide-react";

export default function MockupShowcase() {
  const [activeTab, setActiveTab] = useState<"dentista" | "corporate" | "solar">("dentista");

  // Cycler for interactive preview
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        if (prev === "dentista") return "corporate";
        if (prev === "corporate") return "solar";
        return "dentista";
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-lg lg:max-w-xl mx-auto flex flex-col items-center">
      {/* Decorative ambient glow behind the mockup */}
      <div className="absolute -inset-10 bg-radial from-brand-cyan/25 to-transparent blur-3xl opacity-60 pointer-events-none rounded-full" />

      {/* Slide Toggles */}
      <div className="z-10 flex space-x-2 bg-brand-darker/80 backdrop-blur-md p-1.5 rounded-full border border-brand-cyan/15 mb-6 text-xs font-mono">
        {(["dentista", "corporate", "solar"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3.5 py-1.5 rounded-full transition-all duration-300 capitalize cursor-pointer ${
              activeTab === tab
                ? "bg-brand-cyan text-brand-darker font-medium shadow-[0_0_12px_rgba(0,217,255,0.4)]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {tab === "dentista" ? "Odonto Premium" : tab === "corporate" ? "Corporativo" : "Energia Solar"}
          </button>
        ))}
      </div>

      {/* --- LAPTOP (NOTEBOOK) MOCKUP REPLICATED VIA PURE CSS --- */}
      <div className="relative w-full max-w-[480px] md:max-w-[540px] aspect-[16/10] bg-slate-950 rounded-2xl p-2.5 shadow-2xl border border-slate-700/80 transition-all duration-300">
        
        {/* Screen Bezel Glass */}
        <div className="relative w-full h-full bg-[#04111C] rounded-lg overflow-hidden border border-slate-800 flex flex-col">
          {/* Top bezel notch/camera */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-slate-950 rounded-b-md flex items-center justify-center z-30">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            <div className="w-1 h-1 rounded-full bg-blue-900/60 ml-2" />
          </div>

          {/* Browser Address Bar simulation */}
          <div className="bg-brand-darker/90 border-b border-white/5 py-1.5 px-3 flex items-center space-x-2 z-20 shrink-0">
            <div className="flex space-x-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <div className="flex-1 bg-brand-premium-blue/60 text-[10px] text-slate-400 font-mono rounded px-3 py-0.5 text-center truncate max-w-xs mx-auto border border-white/5">
              https://{activeTab === "dentista" ? "inovaredonto" : activeTab === "corporate" ? "kozakadv" : "apexsolar"}.com.br
            </div>
          </div>

          {/* Screen Content Window */}
          <div className="flex-1 overflow-hidden relative bg-[#04111C]">
            <AnimatePresence mode="wait">
              {activeTab === "dentista" && (
                <motion.div
                  key="dentista"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full p-4 flex flex-col justify-between text-left select-none relative"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-teal-400 font-display flex items-center">
                      <Sparkles className="w-3.5 h-3.5 mr-1" /> INOVARE
                    </span>
                    <span className="text-[9px] bg-teal-500/10 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/20">
                      Clínica Odontológica
                    </span>
                  </div>

                  <div className="my-auto space-y-2">
                    <h4 className="text-sm font-semibold tracking-tight text-white leading-tight max-w-[240px] font-display">
                      Sorrisos de alto padrão exigem Odontologia de Elite.
                    </h4>
                    <p className="text-[10px] text-slate-300 max-w-[200px]">
                      Agende sua consulta particular no coração de Curitiba com infraestrutura 5 estrelas.
                    </p>
                    <div className="flex items-center space-x-2 pt-1">
                      <div className="text-[9px] bg-teal-400 text-slate-950 font-bold px-2 py-1 rounded">
                        Agendar Consulta
                      </div>
                      <div className="text-[9px] text-slate-300 border border-slate-600 px-2 py-0.5 rounded">
                        Conhecer Corpo Clínico
                      </div>
                    </div>
                  </div>

                  {/* Aesthetic visual components panel inside the webpage */}
                  <div className="bg-slate-900/90 border border-white/5 p-2 rounded-lg flex items-center justify-between text-[9px] shadow-lg">
                    <div className="flex items-center space-x-2">
                      <div className="p-1 bg-teal-500/20 rounded">
                        <TrendingUp className="w-3 h-3 text-teal-400" />
                      </div>
                      <div>
                        <div className="text-[8px] text-slate-400">Consultas este mês</div>
                        <div className="font-bold text-white">+220% de Crescimento</div>
                      </div>
                    </div>
                    <div className="flex -space-x-1">
                      {[1, 2, 3].map((n) => (
                        <div key={n} className="w-3.5 h-3.5 rounded-full bg-slate-800 border border-slate-950 flex items-center justify-center text-[6px] font-bold">
                          {n}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "corporate" && (
                <motion.div
                  key="corporate"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full p-4 flex flex-col justify-between text-left select-none relative"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-amber-500 font-display">
                      KOZAK <span className="text-[8px] text-slate-400">& ASSOC.</span>
                    </span>
                    <span className="text-[9px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/20">
                      Advocacia Corporativa
                    </span>
                  </div>

                  <div className="my-auto space-y-2">
                    <h4 className="text-sm font-semibold tracking-tight text-white leading-tight max-w-[260px] font-display">
                      Segurança jurídica e estratégia para grandes empreendimentos.
                    </h4>
                    <p className="text-[10px] text-slate-300 max-w-[220px]">
                      Proteção patrimonial, tributária e compliance com excelência técnica indiscutível.
                    </p>
                    <div className="flex items-center space-x-2 pt-1">
                      <div className="text-[9px] bg-amber-500 text-slate-950 font-bold px-2 py-1 rounded">
                        Falar com Especialistas
                      </div>
                      <div className="text-[9px] text-slate-300 border border-slate-600 px-2 py-0.5 rounded">
                        Ver Áreas de Atuação
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/90 border border-white/5 p-2 rounded-lg flex items-center justify-between text-[9px] shadow-lg">
                    <div className="flex items-center space-x-2">
                      <div className="p-1 bg-amber-500/20 rounded">
                        <Users className="w-3 h-3 text-amber-500" />
                      </div>
                      <div>
                        <div className="text-[8px] text-slate-400">Novos Leads corporativos</div>
                        <div className="font-bold text-white">+140% de conversões</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-amber-500 font-semibold font-mono">
                      <Star className="w-2.5 h-2.5 fill-amber-500" />
                      <Star className="w-2.5 h-2.5 fill-amber-500" />
                      <Star className="w-2.5 h-2.5 fill-amber-500" />
                      <Star className="w-2.5 h-2.5 fill-amber-500" />
                      <Star className="w-2.5 h-2.5 fill-amber-500" />
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "solar" && (
                <motion.div
                  key="solar"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full p-4 flex flex-col justify-between text-left select-none relative"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-lime-500/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-lime-400 font-display">
                      APEX<span className="text-white">SOLAR</span>
                    </span>
                    <span className="text-[9px] bg-lime-500/15 text-lime-400 px-2 py-0.5 rounded-full border border-lime-500/20">
                      Energia Fotovoltaica
                    </span>
                  </div>

                  <div className="my-auto space-y-2">
                    <h4 className="text-sm font-semibold tracking-tight text-white leading-tight max-w-[240px] font-display">
                      Reduza sua conta de energia em até 95% este mês.
                    </h4>
                    <p className="text-[10px] text-slate-300 max-w-[200px]">
                      Simule sua economia instantaneamente e peça o orçamento sem sair de casa.
                    </p>
                    <div className="flex items-center space-x-2 pt-1">
                      <div className="text-[9px] bg-lime-450 text-slate-950 font-bold px-2 py-1 rounded">
                        Simular Economia LP
                      </div>
                      <div className="text-[9px] text-slate-300 border border-slate-600 px-2 py-0.5 rounded">
                        Como Funciona?
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/90 border border-white/5 p-2 rounded-lg flex items-center justify-between text-[9px] shadow-lg">
                    <div className="flex items-center space-x-2">
                      <div className="p-1 bg-lime-500/20 rounded">
                        <Monitor className="w-3 h-3 text-lime-400" />
                      </div>
                      <div>
                        <div className="text-[8px] text-slate-400">Eficiência de Conversão</div>
                        <div className="font-bold text-white">4.2x no Google Ads</div>
                      </div>
                    </div>
                    <div className="text-[10px] text-lime-400 font-bold bg-lime-950 px-2 py-0.5 rounded border border-lime-500/30">
                      R$ -3.200/mês
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Laptop Keyboard base and groove */}
        <div className="absolute -bottom-5 left-[5%] right-[5%] h-5 bg-gradient-to-b from-slate-700 to-slate-900 rounded-b-xl border-t border-slate-650 flex items-center justify-between px-6 shadow-2xl">
          <div className="w-12 h-1 bg-slate-950 rounded-full mx-auto -mt-1" />
        </div>
      </div>

      {/* --- PHONE (CELULAR) OVERLAY MOCKUP --- */}
      <div className="absolute -right-4 -bottom-10 w-32 md:w-40 aspect-[9/18] bg-slate-950 rounded-[2rem] p-1.5 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.8)] border border-slate-700/60 z-20 transition-all duration-300 transform hover:-translate-y-2">
        <div className="relative w-full h-full bg-[#04111C] rounded-[1.8rem] overflow-hidden border border-slate-800 flex flex-col">
          {/* Speaker ear speaker + Dynamic island slot */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-14 h-4 bg-black rounded-full flex items-center justify-center z-30">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-950 ml-auto mr-1" />
          </div>

          <div className="flex-1 overflow-hidden relative pt-6 px-3 flex flex-col justify-between text-[7px] text-left">
            <AnimatePresence mode="wait">
              {activeTab === "dentista" && (
                <motion.div
                  key="dentista-mobile"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col justify-between py-2"
                >
                  <div className="text-teal-400 font-bold text-[8px] flex items-center justify-between">
                    <span>INOVARE</span>
                    <Smartphone className="w-2.5 h-2.5" />
                  </div>
                  
                  <div className="space-y-1.5 my-auto">
                    <div className="text-[10px] font-bold text-white leading-tight">Odontologia Premium no Celular</div>
                    <div className="text-slate-300 leading-normal">Seu sorriso, renovado com tecnologia em minutos.</div>
                    <div className="w-full bg-teal-400 text-slate-950 text-center font-bold py-1 rounded-[4px] mt-1 text-[8px]">
                      Whatsapp Clínico
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-teal-500/15 p-1 rounded">
                    <span className="text-white font-bold block">★ ★ ★ ★ ★</span>
                    <span className="text-[6px] text-slate-400">Aprovado por Dr. Roberto</span>
                  </div>
                </motion.div>
              )}

              {activeTab === "corporate" && (
                <motion.div
                  key="corp-mobile"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col justify-between py-2"
                >
                  <div className="text-amber-500 font-bold text-[8px] flex items-center justify-between">
                    <span>KOZAK</span>
                    <Smartphone className="w-2.5 h-2.5" />
                  </div>
                  
                  <div className="space-y-1.5 my-auto">
                    <div className="text-[10px] font-bold text-white leading-tight">Advocacia sob Medida.</div>
                    <div className="text-slate-300 leading-normal">Defesa de alto escalão na palma da sua mão.</div>
                    <div className="w-full bg-amber-500 text-slate-950 text-center font-bold py-1 rounded-[4px] mt-1 text-[8px]">
                      Contato Imediato
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-amber-500/15 p-1 rounded">
                    <span className="text-amber-500 font-bold block">100% Seguro</span>
                    <span className="text-[6px] text-slate-400">Proteção Avançada LGPD</span>
                  </div>
                </motion.div>
              )}

              {activeTab === "solar" && (
                <motion.div
                  key="solar-mobile"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col justify-between py-2"
                >
                  <div className="text-lime-400 font-bold text-[8px] flex items-center justify-between">
                    <span>APEX S.</span>
                    <Smartphone className="w-2.5 h-2.5" />
                  </div>
                  
                  <div className="space-y-1.5 my-auto">
                    <div className="text-[10px] font-bold text-white leading-tight">Simule Sua Conta Hoje</div>
                    <div className="text-slate-300 leading-normal">Descubra quanto você vai economizar agora.</div>
                    <div className="w-full bg-lime-450 text-slate-950 text-center font-bold py-1 rounded-[4px] mt-1 text-[8px]">
                      Fazer Simulação
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-lime-500/15 p-1 rounded">
                    <span className="text-lime-400 font-bold block">Até -95% Luz</span>
                    <span className="text-[6px] text-slate-400">Rápido e 24 Horas</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Home bar bottom line */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-10 h-1 bg-white/20 rounded-full" />
        </div>
      </div>
    </div>
  );
}
