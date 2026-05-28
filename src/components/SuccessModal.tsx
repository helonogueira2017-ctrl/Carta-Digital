import React from "react";
import { motion } from "motion/react";
import { 
  Check, 
  ChevronRight, 
  MessageSquare, 
  Send, 
  Sparkles, 
  ThumbsUp, 
  X 
} from "lucide-react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  leadData: {
    nome: string;
    empresa: string;
    whatsapp: string;
    tipoProjeto: string;
    mensagem: string;
    totalEstimado?: number;
  };
}

export default function SuccessModal({ isOpen, onClose, leadData }: SuccessModalProps) {
  if (!isOpen) return null;

  // Clean WhatsApp number formatting
  const rawNumber = leadData.whatsapp.replace(/\D/g, "");
  const zapLink = `https://wa.me/5541999990000?text=Olá%20Carta%20Digital!%20Meu%20nome%20é%20${encodeURIComponent(leadData.nome)}%20da%20empresa%20${encodeURIComponent(leadData.empresa)}.%20Acabei%20de%2520solicitar%20um%20orçamento%20no%20site%20para%20um%20projeto%20de%20${encodeURIComponent(leadData.tipoProjeto || "Site")}.`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-[#04111C]/90 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Success Box Content Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="relative bg-brand-darker border border-brand-cyan/20 w-full max-w-lg rounded-2xl overflow-hidden p-6 md:p-8 shadow-2xl z-10"
      >
        {/* Subtle grid pattern in success box bg */}
        <div className="absolute inset-0 tech-grid-dots opacity-20 pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Header Icon */}
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-brand-cyan/10 rounded-full flex items-center justify-center border border-brand-cyan/30 mb-5 relative">
            <Check className="w-8 h-8 text-brand-cyan stroke-[2.5]" />
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-brand-cyan/5 rounded-full -z-10 pointer-events-none"
            />
          </div>

          <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest flex items-center mb-1">
            <Sparkles className="w-3.5 h-3.5 mr-1" /> Solicitação Recebida com Sucesso
          </span>
          <h3 className="font-display font-bold text-xl md:text-2xl text-white">
            Excelente escolha, {leadData.nome}!
          </h3>
          <p className="text-xs text-slate-400 mt-2 max-w-sm">
            Nossos consultores estratégicos já foram notificados sobre o seu projeto para a empresa <strong>{leadData.empresa}</strong>.
          </p>
        </div>

        {/* Data summary indicator */}
        <div className="my-6 p-4 bg-brand-premium-blue/30 rounded-xl border border-brand-cyan/10 text-left">
          <h4 className="text-[10px] uppercase font-mono tracking-widest text-brand-cyan mb-2">Resumo da sua Proposta</h4>
          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Tipo de Projeto:</span>
              <span className="font-medium text-white">{leadData.tipoProjeto || "Landing Page Premium"}</span>
            </div>
            {leadData.totalEstimado ? (
              <div className="flex justify-between">
                <span className="text-slate-400">Investimento Estimado:</span>
                <span className="font-semibold text-brand-cyan">R$ {leadData.totalEstimado.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span className="text-slate-400">WhatsApp Comercial:</span>
              <span className="font-mono">{leadData.whatsapp}</span>
            </div>
          </div>
        </div>

        {/* Step guides */}
        <div className="space-y-4 mb-6">
          <h4 className="text-xs font-semibold text-white tracking-tight">Próximos passos:</h4>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 text-xs text-slate-300">
              <div className="w-5 h-5 rounded-full bg-brand-premium-blue text-brand-cyan flex items-center justify-center font-mono font-bold text-[10px] shrink-0 mt-0.5">
                1
              </div>
              <p>
                <strong>Análise Técnica:</strong> Nossa equipe vai analisar as dores do seu nicho e preparar um protótipo visual inicial (gratuito) para sua empresa.
              </p>
            </div>
            <div className="flex items-start space-x-3 text-xs text-slate-300">
              <div className="w-5 h-5 rounded-full bg-brand-premium-blue text-brand-cyan flex items-center justify-center font-mono font-bold text-[10px] shrink-0 mt-0.5">
                2
              </div>
              <p>
                <strong>Contato em menos de 1 hora:</strong> Iremos chamar você no WhatsApp para agendar uma rápida call de alinhamento sem compromisso.
              </p>
            </div>
          </div>
        </div>

        {/* Instantly activate WhatsApp CTA for faster contact */}
        <div className="flex flex-col space-y-2">
          <a
            href={zapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#25D366] text-black font-display font-medium text-xs py-3.5 px-4 rounded-xl flex items-center justify-center hover:bg-[#20ba56] transition-all hover:shadow-[0_0_15px_rgba(37,211,102,0.4)] cursor-pointer text-center"
          >
            <MessageSquare className="w-4 h-4 mr-2 stroke-[2.5]" />
            Acelerar Contato via WhatsApp
          </a>
          <button
            onClick={onClose}
            className="w-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 font-display font-medium text-xs py-3.5 px-4 rounded-xl flex items-center justify-center transition cursor-pointer"
          >
            <ThumbsUp className="w-4 h-4 mr-2" /> Entendi, vou aguardar o contato
          </button>
        </div>
      </motion.div>
    </div>
  );
}
