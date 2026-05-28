import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CALC_PROJECT_TYPES, 
  CALC_ADDITIONAL_FEATURES, 
  ProjectCalcOption 
} from "../data";
import { Check, Cpu, DollarSign, HelpCircle, Layout, Sparkles, Wand2 } from "lucide-react";

interface LiveCalculatorProps {
  onApplyEstimate: (data: {
    projectType: string;
    addons: string[];
    totalEstimated: number;
  }) => void;
}

export default function LiveCalculator({ onApplyEstimate }: LiveCalculatorProps) {
  const [selectedType, setSelectedType] = useState<string>(CALC_PROJECT_TYPES[0].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["seo", "whats"]);
  const [total, setTotal] = useState<number>(0);
  const [applied, setApplied] = useState<boolean>(false);

  // Auto calculate total when options change
  useEffect(() => {
    const basePrice = CALC_PROJECT_TYPES.find(p => p.id === selectedType)?.basePrice || 0;
    const addonsPrice = CALC_ADDITIONAL_FEATURES
      .filter(feature => selectedAddons.includes(feature.id))
      .reduce((acc, curr) => acc + curr.price, 0);

    setTotal(basePrice + addonsPrice);
  }, [selectedType, selectedAddons]);

  const toggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter(item => item !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
    setApplied(false);
  };

  const selectProjectType = (id: string) => {
    setSelectedType(id);
    setApplied(false);
  };

  const handleApply = () => {
    const pType = CALC_PROJECT_TYPES.find(p => p.id === selectedType)?.name || "";
    const pAddons = CALC_ADDITIONAL_FEATURES
      .filter(feature => selectedAddons.includes(feature.id))
      .map(item => item.name);

    onApplyEstimate({
      projectType: pType,
      addons: pAddons,
      totalEstimated: total
    });
    setApplied(true);

    // Smooth scroll to form
    const formElement = document.getElementById("orcamento-form");
    if (formElement) {
      setTimeout(() => {
        formElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }
  };

  const activeProjectInfo = CALC_PROJECT_TYPES.find(p => p.id === selectedType);

  return (
    <div className="w-full bg-brand-darker/60 backdrop-blur-md rounded-2xl border border-brand-cyan/15 overflow-hidden transition-all duration-300">
      {/* Header bar */}
      <div className="bg-brand-premium-blue/40 px-6 py-4 border-b border-brand-cyan/10 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Wand2 className="w-5 h-5 text-brand-cyan" />
          <span className="font-display font-medium text-slate-200">Calculadora de Orçamento Rápido</span>
        </div>
        <span className="text-[10px] bg-brand-cyan/10 text-brand-cyan px-2.5 py-0.5 rounded-full border border-brand-cyan/25 font-mono">
          ESTIMATIVA INSTANTÂNEA
        </span>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Options selection */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <label className="text-xs font-mono text-slate-400 block mb-3 uppercase tracking-wider flex items-center">
              <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full mr-2" />
              Passo 1: Selecione o Formato do Projeto
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CALC_PROJECT_TYPES.map((type) => {
                const isSelected = selectedType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => selectProjectType(type.id)}
                    className={`p-3.5 rounded-xl text-left border cursor-pointer transition-all duration-300 flex flex-col justify-between h-28 relative overflow-hidden group ${
                      isSelected
                        ? "bg-brand-premium-blue/40 border-brand-cyan shadow-[0_0_15px_rgba(0,217,255,0.1)]"
                        : "bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60"
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-4 h-4 bg-brand-cyan rounded-full flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-brand-darker stroke-[3]" />
                      </div>
                    )}
                    <span className={`text-xs font-mono ${isSelected ? "text-brand-cyan" : "text-slate-400"}`}>
                      R$ {type.basePrice.toLocaleString("pt-BR")} base
                    </span>
                    <div>
                      <h4 className="text-xs font-semibold text-white tracking-tight">{type.name}</h4>
                      <p className="text-[9px] text-slate-400 mt-1 line-clamp-2">
                        {type.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-slate-400 block mb-3 uppercase tracking-wider flex items-center">
              <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full mr-2" />
              Passo 2: Adicione Diferenciais de Conversão
            </label>
            <div className="space-y-2">
              {CALC_ADDITIONAL_FEATURES.map((feature) => {
                const isChecked = selectedAddons.includes(feature.id);
                return (
                  <button
                    key={feature.id}
                    onClick={() => toggleAddon(feature.id)}
                    className={`w-full p-3 rounded-xl border cursor-pointer transition-all duration-300 text-left flex items-start justify-between space-x-3 ${
                      isChecked
                        ? "bg-brand-premium-blue/30 border-brand-cyan/50"
                        : "bg-slate-900/25 border-slate-800/80 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border transition-all ${
                        isChecked
                          ? "bg-brand-cyan border-brand-cyan text-brand-darker"
                          : "border-slate-700 bg-slate-900"
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div>
                        <h4 className="text-xs font-medium text-white">{feature.name}</h4>
                        <p className="text-[9px] text-slate-400 mt-0.5 leading-normal max-w-md sm:max-w-xl">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                    <span className={`text-xs font-mono shrink-0 ${isChecked ? "text-brand-cyan" : "text-slate-300"}`}>
                      +R$ {feature.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Total Summary Panel */}
        <div className="lg:col-span-5 bg-brand-premium-blue/20 rounded-xl border border-brand-cyan/10 p-5 flex flex-col justify-between relative overflow-hidden self-start">
          {/* Aesthetic grid lines */}
          <div className="absolute inset-0 tech-grid-dots opacity-20 pointer-events-none" />

          <div>
            <h4 className="text-xs font-mono text-brand-cyan tracking-wider uppercase mb-4 flex items-center">
              <Cpu className="w-3.5 h-3.5 mr-1" />
              Resumo do Projeto
            </h4>

            {/* Base Type info */}
            <div className="mb-4 pb-4 border-b border-brand-cyan/10">
              <span className="text-[9px] text-slate-400 uppercase tracking-widest font-mono">Formato Base</span>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs font-semibold text-white">{activeProjectInfo?.name}</span>
                <span className="text-xs font-mono text-slate-300">
                  R$ {activeProjectInfo?.basePrice.toLocaleString("pt-BR")}
                </span>
              </div>
            </div>

            {/* Selected Addons breakdown */}
            <div className="mb-4">
              <span className="text-[9px] text-slate-400 uppercase tracking-widest font-mono">Diferenciais Extras ({selectedAddons.length})</span>
              <div className="space-y-2 mt-2">
                {selectedAddons.length === 0 ? (
                  <p className="text-[10px] text-slate-500 italic">Nenhum adicional ativado. Ative recursos acima para maximizar resultados.</p>
                ) : (
                  CALC_ADDITIONAL_FEATURES
                    .filter(f => selectedAddons.includes(f.id))
                    .map(addon => (
                      <div key={addon.id} className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-300 flex items-center">
                          <span className="w-1 h-1 bg-brand-cyan rounded-full mr-2" />
                          {addon.name}
                        </span>
                        <span className="text-slate-300 font-mono">+R$ {addon.price}</span>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-brand-cyan/15 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[9px] text-slate-400 uppercase tracking-widest font-mono block">Investimento Estimado</span>
                <span className="text-[10px] text-orange-400">Ou em até 12x no cartão</span>
              </div>
              <div className="text-right">
                <motion.div 
                  key={total}
                  initial={{ scale: 0.9, opacity: 0.8 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-2xl font-bold font-display text-white flex items-center justify-end text-glow-cyan"
                >
                  <span className="text-xs font-normal text-slate-400 mr-1">R$</span>
                  {total.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </motion.div>
                <span className="text-[9px] text-slate-400 block font-mono">Aprox. {15 + selectedAddons.length * 2} dias úteis</span>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleApply}
              className={`w-full py-3.5 rounded-xl font-display font-medium text-xs flex items-center justify-center transition-all cursor-pointer ${
                applied
                  ? "bg-slate-800 text-brand-cyan border border-brand-cyan/40"
                  : "bg-brand-cyan text-brand-darker hover:shadow-[0_0_20px_rgba(0,217,255,0.4)]"
              }`}
            >
              {applied ? (
                <>
                  <Check className="w-4 h-4 mr-2" /> Aplicado! Complete seus dados abaixo
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" /> Inserir Orçamento no Formulário
                </>
              )}
            </motion.button>
            <p className="text-[9px] text-slate-500 text-center">
              *A estimativa de orçamento é um valor de referência. Personalizamos de acordo com particularidades do seu nicho de atuação.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
