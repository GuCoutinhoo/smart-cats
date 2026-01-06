
import React from 'react';
import { 
  Smartphone, 
  Battery, 
  Zap, 
  Settings, 
  Cpu, 
  Clock, 
  ShieldCheck, 
  Gem, 
  MessageSquare, 
  FileText 
} from 'lucide-react';
import { DifferentialItem, ServiceCardProps } from './types';

export const PHONE_NUMBER = "5511999999999";
export const WHATSAPP_URL = `https://wa.me/${PHONE_NUMBER}`;

export const getWhatsAppUrl = (message: string) => {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
};

export const SERVICES: ServiceCardProps[] = [
  {
    title: 'Troca de Tela',
    description: 'Telas originais e de alta qualidade para todas as marcas.',
    icon: <Smartphone className="w-8 h-8 text-[#00f2ff]" />,
    delay: 0.1
  },
  {
    title: 'Troca de Bateria',
    description: 'Devolva a autonomia ao seu aparelho com baterias novas.',
    icon: <Battery className="w-8 h-8 text-[#00f2ff]" />,
    delay: 0.2
  },
  {
    title: 'Conector de Carga',
    description: 'Reparo rápido para problemas de carregamento e dados.',
    icon: <Zap className="w-8 h-8 text-[#00f2ff]" />,
    delay: 0.3
  },
  {
    title: 'Reparo Avançado',
    description: 'Micro-soldagem e reparos complexos em placa-mãe.',
    icon: <Cpu className="w-8 h-8 text-[#00f2ff]" />,
    delay: 0.4
  },
  {
    title: 'Atualização Software',
    description: 'Recuperação de sistema e otimização de performance.',
    icon: <Settings className="w-8 h-8 text-[#00f2ff]" />,
    delay: 0.5
  }
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    title: 'Atendimento Rápido',
    description: 'Sabemos que você não pode ficar sem seu celular.',
    icon: <Clock className="w-6 h-6 text-[#00f2ff]" />
  },
  {
    title: 'Orçamento Grátis',
    description: 'Diagnóstico transparente sem compromisso.',
    icon: <FileText className="w-6 h-6 text-[#00f2ff]" />
  },
  {
    title: 'Peças de Qualidade',
    description: 'Apenas componentes selecionados e testados.',
    icon: <Gem className="w-6 h-6 text-[#00f2ff]" />
  },
  {
    title: 'Garantia Real',
    description: 'Tranquilidade e suporte pós-serviço.',
    icon: <ShieldCheck className="w-6 h-6 text-[#00f2ff]" />
  },
  {
    title: 'Suporte WhatsApp',
    description: 'Acompanhe seu reparo em tempo real.',
    icon: <MessageSquare className="w-6 h-6 text-[#00f2ff]" />
  }
];
