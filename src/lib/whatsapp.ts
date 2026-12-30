import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '../config/site';
import type { Product } from '../data/products';
import type { CartItem } from '../types/cart';
import { formatBRL, formatPrice } from './format';

const VARIANT_LABELS: Record<string, string> = {
  'cor-google': 'Cor da placa Google',
  acabamento: 'Acabamento',
  formato: 'Formato',
};

function variantLines(variants: Record<string, string>): string[] {
  return Object.entries(variants).map(([id, value]) => `${VARIANT_LABELS[id] ?? id}: ${value}`);
}

/** Mensagem de dúvida sobre um produto específico (não é o checkout da sacola). */
export function buildProductInquiryMessage(
  product: Product,
  variants: Record<string, string> = {},
  quantity = 1,
): string {
  const lines: string[] = [
    `Olá, NFC Bussines! Tenho interesse neste produto:`,
    '',
    `• *${product.name}*`,
    `• Quantidade: ${quantity}`,
  ];

  const variantText = variantLines(variants).join(' | ');
  if (variantText) lines.push(`• Modelo/cor: ${variantText}`);
  lines.push(`• Preço: ${formatPrice(product.price)}`);
  lines.push('', 'Pode me explicar como funciona a configuração e a entrega?');
  return lines.join('\n');
}

export interface CartCheckoutSummary {
  items: CartItem[];
  orderNote: string;
  subtotal: number;
  hasQuoteItems: boolean;
}

/** Monta a mensagem final do pedido para abrir o WhatsApp da NFC Bussines. */
export function buildCartWhatsAppMessage({
  items,
  orderNote,
  subtotal,
  hasQuoteItems,
}: CartCheckoutSummary): string {
  const lines: string[] = [
    'Olá, NFC Bussines! Quero finalizar meu pedido pelo site.',
    '',
    '*Itens do pedido:*',
  ];

  items.forEach((item, index) => {
    lines.push(`${index + 1}. *${item.name}*`);
    lines.push(`   Qtd: ${item.quantity}`);

    const variantText = variantLines(item.variants).join(' | ');
    if (variantText) lines.push(`   Modelo/cor: ${variantText}`);

    const cleanNote = item.note.trim();
    if (cleanNote) lines.push(`   Personalização/observação: ${cleanNote}`);

    if (item.unitPrice === null) {
      lines.push('   Valor unitário: Sob consulta');
    } else {
      lines.push(`   Valor unitário: ${formatBRL(item.unitPrice)}`);
      lines.push(`   Subtotal do item: ${formatBRL(item.unitPrice * item.quantity)}`);
    }
    lines.push('');
  });

  lines.push(`*Subtotal dos itens com preço: ${formatBRL(subtotal)}*`);
  if (hasQuoteItems) {
    lines.push('Há itens sob consulta que serão orçados pela equipe antes do fechamento.');
  }

  const cleanOrderNote = orderNote.trim();
  if (cleanOrderNote) {
    lines.push('', `*Observações do pedido:* ${cleanOrderNote}`);
  }

  lines.push(
    '',
    'Aguardo a confirmação do pedido e as orientações para pagamento e entrega.',
  );

  return lines.join('\n');
}

export function buildCartWhatsAppUrl(summary: CartCheckoutSummary): string {
  return buildWhatsAppUrl(buildCartWhatsAppMessage(summary));
}

export function whatsAppDefaultUrl(): string {
  return buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
}

export interface EnterpriseProposalInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  segment: string;
  quantity: string;
  deadline: string;
  message: string;
}

export function buildEnterpriseProposalMessage(data: EnterpriseProposalInput): string {
  return [
    'Olá, NFC Bussines! Quero uma proposta para empresas.',
    '',
    `*Nome:* ${data.name}`,
    `*Empresa:* ${data.company}`,
    `*E-mail:* ${data.email}`,
    `*Telefone/WhatsApp:* ${data.phone}`,
    `*Segmento:* ${data.segment}`,
    `*Quantidade estimada:* ${data.quantity}`,
    `*Prazo desejado:* ${data.deadline || 'A combinar'}`,
    '',
    `*Sobre o projeto:* ${data.message || 'Quero entender as melhores opções de kits e personalização.'}`,
  ].join('\n');
}
