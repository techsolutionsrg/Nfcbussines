export type FeatureId =
  | 'aproximacao'
  | 'qrcode'
  | 'offline'
  | 'link'
  | 'whatsdirect'
  | 'pdf';

export interface FeatureItem {
  id: FeatureId;
  /** Texto curto exibido no botão/aba. */
  tabLabel: string;
  /** Título do painel. */
  title: string;
  /** Texto oficial da NFC Bussines. */
  description: string;
  points: readonly string[];
  accent: string;
}

export const FEATURES: readonly FeatureItem[] = [
  {
    id: 'aproximacao',
    tabLabel: 'Aproximação',
    title: 'Aproximação inteligente, sem aplicativo',
    description:
      'O chip dentro das placas é responsável pelo funcionamento da aproximação. Funciona tanto para Android quanto para iPhone e não é necessário baixar nenhum aplicativo.',
    points: [
      'Compatível com Android e iPhone',
      'Aproximação de até 5 cm',
      'Zero aplicativo: o celular já faz tudo',
    ],
    accent: '#ff6a00',
  },
  {
    id: 'qrcode',
    tabLabel: 'QR Code',
    title: 'Um QR Code exclusivo para o seu perfil',
    description:
      'Gere um QR Code exclusivo do seu perfil através do nosso sistema e utilize ele sempre que quiser.',
    points: [
      'QR Code próprio, gerado pelo nosso sistema',
      'Use quantas vezes quiser, sem limite de leituras',
      'Alternativa perfeita para quem prefere escanear',
    ],
    accent: '#f5b942',
  },
  {
    id: 'offline',
    tabLabel: 'Offline',
    title: 'Funciona até onde não tem sinal',
    description:
      'O QR Code offline da NFC Bussines, ao ser lido salva o contato direto na agenda com nome, e-mail, telefone e o link personalizado do seu perfil, funcionando offline em eventos superlotados sem internet ou até no deserto.',
    points: [
      'Salva nome, e-mail, telefone e link do perfil na agenda',
      'Funciona em eventos lotados, sem sinal ou no deserto',
      'Seu contato fica salvo mesmo sem conexão',
    ],
    accent: '#5bd6a0',
  },
  {
    id: 'link',
    tabLabel: 'Link personalizado',
    title: 'Um link só seu, em qualquer lugar',
    description:
      'Use o link exclusivo do seu perfil e compartilhe ele em suas redes sociais como na biografia do Instagram.',
    points: [
      'Link exclusivo com a identidade do seu negócio',
      'Perfeito para a bio do Instagram e outras redes',
      'Centralize WhatsApp, Pix, redes e catálogo em um só lugar',
    ],
    accent: '#e879b9',
  },
  {
    id: 'whatsdirect',
    tabLabel: 'WhatsDirect',
    title: 'Seu cartão direto no WhatsApp do cliente',
    description:
      'Envie seu cartão NFC Bussines em segundos para um número de WhatsApp mesmo que ele não esteja salvo na sua agenda. Seu cliente fica com seu contato e você com o dele.',
    points: [
      'Envie para qualquer número, salvo ou não na agenda',
      'Seu cliente fica com seu contato e você com o dele',
      'Ideal para feiras, prospecção e atendimento rápido',
    ],
    accent: '#25d366',
  },
  {
    id: 'pdf',
    tabLabel: 'PDF',
    title: 'Seu cartão em PDF, pronto para compartilhar',
    description:
      'Baixe uma versão em PDF e compartilhe o arquivo mesmo off-line.',
    points: [
      'Baixe e compartilhe quando e onde quiser',
      'Funciona off-line, sem depender de conexão',
      'Ótimo para anexar em propostas e conversas',
    ],
    accent: '#ff8b3d',
  },
];
