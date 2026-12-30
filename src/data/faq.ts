export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'como-funciona',
    question: 'Como funciona a placa NFC da NFC Bussines?',
    answer:
      'A placa tem um chip NFC integrado. Basta aproximar o celular do cliente a até 5 cm para abrir o destino configurado — WhatsApp, Instagram, Google, Pix, Wi-Fi ou o seu link personalizado. Também é possível usar o QR Code impresso na placa.',
  },
  {
    id: 'compatibilidade',
    question: 'Funciona em Android e iPhone? Precisa baixar aplicativo?',
    answer:
      'Sim, funciona em celulares Android e iPhone com leitura NFC. Não é necessário baixar nenhum aplicativo: o próprio celular reconhece a aproximação e abre o conteúdo.',
  },
  {
    id: 'aproximacao',
    question: 'Qual é a distância de aproximação e como usar?',
    answer:
      'A aproximação funciona em até 5 cm. Basta encostar ou chegar bem perto da placa com a parte de trás do celular, na região do sensor NFC. Se preferir, aponte a câmera para o QR Code.',
  },
  {
    id: 'offline',
    question: 'O que acontece se o cliente estiver sem internet?',
    answer:
      'O QR Code offline da NFC Bussines salva o contato direto na agenda, com nome, e-mail, telefone e o link personalizado do perfil. Assim, mesmo em eventos superlotados sem sinal, o contato fica registrado no celular.',
  },
  {
    id: 'kits',
    question: 'Como funcionam os kits de 2, 3, 4 e 5 placas?',
    answer:
      'Cada kit reúne placas com funções diferentes. O Kit 2 custa R$ 59,90, o Kit 3 custa R$ 79,90, o Kit 4 custa R$ 109,90 e o Kit Completo com 5 placas custa R$ 129,90. Você pode montar a combinação exata no seletor do site ou falar com a nossa equipe pelo WhatsApp.',
  },
  {
    id: 'especificacoes',
    question: 'Quais são as especificações técnicas das placas?',
    answer:
      'As placas em kit têm cartão NFC de 10x10 cm, acrílico premium reforçado, tecnologia NFC integrada sem toque e sem contato e aproximação de até 5 cm. Tudo isso com QR Code integrado e compatibilidade com Android e iPhone.',
  },
  {
    id: 'personalizacao',
    question: 'Como funciona a personalização?',
    answer:
      'Após a compra, o time de designers da NFC Bussines prepara uma prévia da arte e envia para a sua aprovação antes da produção. Só depois do seu “ok” o pedido segue para fabricação. Isso vale para displays em resina, cartões e placas personalizadas.',
  },
  {
    id: 'troca-link',
    question: 'Posso usar o mesmo perfil para várias funções?',
    answer:
      'Sim. O link personalizado do seu perfil pode reunir suas redes sociais, Pix, catálogo e outras informações. As placas podem apontar para esse perfil ou para destinos específicos, conforme a combinação escolhida.',
  },
  {
    id: 'pedido-entrega',
    question: 'Como faço o pedido e recebo meu kit?',
    answer:
      'Monte seu pedido na sacola do site e clique em “Finalizar pedido no WhatsApp”. A mensagem já vai formatada com itens, quantidades, cores e observações. Nossa equipe confirma a arte, o prazo de produção e a entrega diretamente pelo WhatsApp.',
  },
  {
    id: 'pagamento',
    question: 'Quais são as formas de pagamento?',
    answer:
      'O site não processa pagamentos. O fechamento é feito pelo WhatsApp, onde nossa equipe informa as formas de pagamento disponíveis e combina todos os detalhes do pedido com você.',
  },
];
