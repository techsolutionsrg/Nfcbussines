import {
  ArrowDown,
  ArrowRight,
  Building2,
  Check,
  CircleAlert,
  CircleCheck,
  MessageSquareText,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import { SmartImage } from '../components/ui/SmartImage';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE, SITE_NAME, SITE_URL } from '../config/site';
import { ENTERPRISE_SEGMENTS, ENTERPRISE_STATS, ENTERPRISE_STEPS } from '../data/content';
import { onlyDigits } from '../lib/format';
import { buildEnterpriseProposalMessage } from '../lib/whatsapp';
import styles from './EnterprisePage.module.css';

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  segment: string;
  quantity: string;
  deadline: string;
  message: string;
}

type FormField = keyof FormState;
type FormErrors = Partial<Record<FormField, string>>;

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  segment: '',
  quantity: '',
  deadline: '',
  message: '',
};

const QUANTITY_OPTIONS = [
  'Até 5 placas',
  '6 a 15 placas',
  '16 a 50 placas',
  '51 a 100 placas',
  'Mais de 100 placas',
] as const;

const DEADLINE_OPTIONS = [
  'O quanto antes',
  'Em até 7 dias',
  'Em até 15 dias',
  'Em até 30 dias',
  'Ainda estou planejando',
] as const;

const FIELD_ORDER: readonly FormField[] = [
  'name',
  'company',
  'email',
  'phone',
  'segment',
  'quantity',
];

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo.';
  }
  if (values.company.trim().length < 2) {
    errors.company = 'Informe o nome da empresa.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Informe um e-mail válido, como nome@empresa.com.br.';
  }
  const phoneDigits = onlyDigits(values.phone);
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.phone = 'Informe DDD + número, com 10 ou 11 dígitos.';
  }
  if (!values.segment) {
    errors.segment = 'Selecione o segmento do seu negócio.';
  }
  if (!values.quantity) {
    errors.quantity = 'Selecione a quantidade estimada.';
  }
  return errors;
}

const BENEFITS = [
  'Curadoria de kits de acordo com o objetivo de cada ponto de contato',
  'Personalização com a identidade da sua marca e aprovação de arte',
  'Atendimento consultivo pelo WhatsApp, do orçamento ao pós-venda',
  'Condições e combinações especiais para múltiplas unidades',
] as const;

export function EnterprisePage() {
  const [values, setValues] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [lastUrl, setLastUrl] = useState<string | null>(null);

  const segmentOptions = useMemo(
    () => [...ENTERPRISE_SEGMENTS.map((segment) => segment.title), 'Outro segmento'],
    [],
  );

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Soluções NFC para empresas — NFC Bussines',
      serviceType: 'Placas e kits NFC personalizados para empresas',
      provider: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
      areaServed: 'BR',
      url: `${SITE_URL}/para-empresas`,
      description:
        'Kits e placas NFC personalizadas para restaurantes, clínicas, salões, lojas, hotéis e eventos. Google, WhatsApp, Instagram, Pix e Wi-Fi com Tecnologia NFC.',
    }),
    [],
  );

  const setField = (field: FormField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (attempted && errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
    if (lastUrl) setLastUrl(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstField = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstField) {
        const target = document.getElementById(`enterprise-${firstField}`);
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: 'center' });
      }
      setLastUrl(null);
      return;
    }

    const message = buildEnterpriseProposalMessage(values);
    const url = buildWhatsAppUrl(message);
    setLastUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className={styles.page}>
      <Seo
        title={`Para empresas — Kits e placas NFC personalizadas | ${SITE_NAME}`}
        description="Leve a Tecnologia NFC para a sua empresa: kits personalizados com Google, WhatsApp, Instagram, PIX e Wi-Fi para restaurantes, clínicas, lojas, hotéis e eventos. Peça uma proposta pelo WhatsApp."
        path="/para-empresas"
        jsonLd={jsonLd}
      />

      <section className={styles.hero} aria-labelledby="enterprise-title">
        <span className={styles.heroGlow} aria-hidden="true" />
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <span className="eyebrow">NFC Bussines para empresas</span>
            <h1 id="enterprise-title" className={styles.heroTitle}>
              A sua marca, o seu cliente e o seu próximo pedido a{' '}
              <span className="textAccent">um toque.</span>
            </h1>
            <p className={styles.heroLead}>
              Padronize a experiência NFC em cada unidade, balcão ou evento. A NFC Bussines monta
              kits personalizados com Google, WhatsApp, Instagram, Pix e Wi-Fi — com a identidade
              visual da sua empresa e suporte do orçamento à implantação.
            </p>

            <div className={styles.heroActions}>
              <a href="#proposta" className="btn btn--primary btn--lg">
                Pedir proposta
                <ArrowDown aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp btn--lg"
              >
                <FaWhatsapp size={20} aria-hidden="true" />
                Falar com um especialista
              </a>
            </div>

            <ul className={styles.heroPoints} aria-label="Diferenciais para empresas">
              <li>
                <CircleCheck size={16} aria-hidden="true" />
                +100.000 clientes atendidos
              </li>
              <li>
                <CircleCheck size={16} aria-hidden="true" />
                Projetos personalizados
              </li>
              <li>
                <CircleCheck size={16} aria-hidden="true" />
                Atendimento consultivo
              </li>
            </ul>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroFrame}>
              <SmartImage
                imageKey="combo"
                alt="Kit de placas NFC Bussines personalizadas para empresas, com Google, Instagram e Pix"
                loading="eager"
                fetchPriority="high"
                width={1200}
                height={900}
              />
            </div>
            <span className={styles.heroTag}>
              <Sparkles size={14} aria-hidden="true" />
              Kits personalizados com a identidade da sua marca
            </span>
          </div>
        </div>

        <div className="container">
          <ul className={styles.stats} aria-label="Números da NFC Bussines">
            {ENTERPRISE_STATS.map((stat) => (
              <li key={stat.label} className={styles.stat}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="segments-title">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Segmentos atendidos</span>
            <h2 id="segments-title" className="sectionTitle">
              Cada negócio tem um <span className="textAccent">ponto de contato.</span>
            </h2>
            <p className={styles.sectionLead}>
              A mesma tecnologia resolve desafios diferentes em cada segmento. Veja como empresas
              como a sua costumam combinar as placas NFC.
            </p>
          </Reveal>

          <div className={styles.segments}>
            {ENTERPRISE_SEGMENTS.map((segment, index) => (
              <Reveal key={segment.id} delay={(index % 3) * 80}>
                <article className={styles.segment}>
                  <span className={styles.segmentNumber}>0{index + 1}</span>
                  <h3 className={styles.segmentTitle}>{segment.title}</h3>
                  <p className={styles.segmentText}>{segment.description}</p>
                  <div className={styles.tagRow}>
                    {segment.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="process-title">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Como funciona</span>
            <h2 id="process-title" className="sectionTitle">
              Do primeiro contato à <span className="textAccent">placa no balcão.</span>
            </h2>
            <p className={styles.sectionLead}>
              Um processo simples e acompanhado de perto, sem juridiquês e sem surpresas.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <ol className={styles.steps}>
              {ENTERPRISE_STEPS.map((step) => (
                <li key={step.number} className={styles.step}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {step.number}
                  </span>
                  <div>
                    <strong>{step.title}</strong>
                    <span>{step.description}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section id="proposta" className={styles.formSection} aria-labelledby="form-title">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Solicite uma proposta</span>
            <h2 id="form-title" className="sectionTitle">
              Conte sobre o seu projeto. <span className="textAccent">A gente monta o kit.</span>
            </h2>
            <p className={styles.sectionLead}>
              Preencha os campos abaixo. Ao enviar, abrimos o WhatsApp com uma mensagem pronta com
              os dados do seu pedido para a nossa equipe.
            </p>
          </Reveal>

          <div className={styles.formLayout}>
            <Reveal>
              <aside className={styles.formAside}>
                <strong className={styles.formAsideTitle}>
                  <MessageSquareText size={19} aria-hidden="true" />
                  Por que pedir uma proposta?
                </strong>
                <p className={styles.formAsideText}>
                  Para projetos com várias placas ou personalização, indicamos a combinação que faz
                  mais sentido para o seu negócio e para o seu orçamento.
                </p>
                <ul className={styles.benefits}>
                  {BENEFITS.map((benefit) => (
                    <li key={benefit}>
                      <Check size={15} aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <a
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn--whatsapp btn--sm ${styles.asideCta}`}
                >
                  <FaWhatsapp size={17} aria-hidden="true" />
                  Prefiro chamar no WhatsApp
                </a>
              </aside>
            </Reveal>

            <Reveal delay={100}>
              <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
                {attempted && errorCount > 0 ? (
                  <div className={styles.errorSummary} role="alert">
                    Revise {errorCount} {errorCount === 1 ? 'campo' : 'campos'} destacados abaixo
                    para abrir o WhatsApp.
                  </div>
                ) : null}

                <div className={styles.formGrid}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="enterprise-name">
                      Nome completo
                    </label>
                    <input
                      id="enterprise-name"
                      name="name"
                      className={styles.control}
                      value={values.name}
                      onChange={(event) => setField('name', event.target.value)}
                      placeholder="Seu nome"
                      autoComplete="name"
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'error-enterprise-name' : undefined}
                    />
                    {errors.name ? (
                      <span id="error-enterprise-name" className={styles.fieldError}>
                        <CircleAlert size={13} aria-hidden="true" />
                        {errors.name}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="enterprise-company">
                      Empresa
                    </label>
                    <input
                      id="enterprise-company"
                      name="company"
                      className={styles.control}
                      value={values.company}
                      onChange={(event) => setField('company', event.target.value)}
                      placeholder="Nome do seu negócio"
                      autoComplete="organization"
                      aria-invalid={errors.company ? 'true' : undefined}
                      aria-describedby={errors.company ? 'error-enterprise-company' : undefined}
                    />
                    {errors.company ? (
                      <span id="error-enterprise-company" className={styles.fieldError}>
                        <CircleAlert size={13} aria-hidden="true" />
                        {errors.company}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="enterprise-email">
                      E-mail
                    </label>
                    <input
                      id="enterprise-email"
                      name="email"
                      type="email"
                      className={styles.control}
                      value={values.email}
                      onChange={(event) => setField('email', event.target.value)}
                      placeholder="nome@empresa.com.br"
                      autoComplete="email"
                      inputMode="email"
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'error-enterprise-email' : undefined}
                    />
                    {errors.email ? (
                      <span id="error-enterprise-email" className={styles.fieldError}>
                        <CircleAlert size={13} aria-hidden="true" />
                        {errors.email}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="enterprise-phone">
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="enterprise-phone"
                      name="phone"
                      type="tel"
                      className={styles.control}
                      value={values.phone}
                      onChange={(event) => setField('phone', event.target.value)}
                      placeholder="(51) 99999-9999"
                      autoComplete="tel"
                      inputMode="tel"
                      aria-invalid={errors.phone ? 'true' : undefined}
                      aria-describedby={errors.phone ? 'error-enterprise-phone' : undefined}
                    />
                    {errors.phone ? (
                      <span id="error-enterprise-phone" className={styles.fieldError}>
                        <CircleAlert size={13} aria-hidden="true" />
                        {errors.phone}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="enterprise-segment">
                      Segmento
                    </label>
                    <select
                      id="enterprise-segment"
                      name="segment"
                      className={styles.control}
                      value={values.segment}
                      onChange={(event) => setField('segment', event.target.value)}
                      aria-invalid={errors.segment ? 'true' : undefined}
                      aria-describedby={errors.segment ? 'error-enterprise-segment' : undefined}
                    >
                      <option value="">Selecione o segmento</option>
                      {segmentOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.segment ? (
                      <span id="error-enterprise-segment" className={styles.fieldError}>
                        <CircleAlert size={13} aria-hidden="true" />
                        {errors.segment}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="enterprise-quantity">
                      Quantidade estimada
                    </label>
                    <select
                      id="enterprise-quantity"
                      name="quantity"
                      className={styles.control}
                      value={values.quantity}
                      onChange={(event) => setField('quantity', event.target.value)}
                      aria-invalid={errors.quantity ? 'true' : undefined}
                      aria-describedby={errors.quantity ? 'error-enterprise-quantity' : undefined}
                    >
                      <option value="">Selecione a quantidade</option>
                      {QUANTITY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.quantity ? (
                      <span id="error-enterprise-quantity" className={styles.fieldError}>
                        <CircleAlert size={13} aria-hidden="true" />
                        {errors.quantity}
                      </span>
                    ) : null}
                  </div>

                  <div className={`${styles.field} ${styles.fieldFull}`}>
                    <label className={styles.label} htmlFor="enterprise-deadline">
                      Prazo desejado <small>(opcional)</small>
                    </label>
                    <select
                      id="enterprise-deadline"
                      name="deadline"
                      className={styles.control}
                      value={values.deadline}
                      onChange={(event) => setField('deadline', event.target.value)}
                    >
                      <option value="">A combinar</option>
                      {DEADLINE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={`${styles.field} ${styles.fieldFull}`}>
                    <label className={styles.label} htmlFor="enterprise-message">
                      Sobre o projeto <small>(opcional)</small>
                    </label>
                    <textarea
                      id="enterprise-message"
                      name="message"
                      className={styles.control}
                      value={values.message}
                      onChange={(event) => setField('message', event.target.value)}
                      maxLength={600}
                      placeholder="Ex.: tenho 2 unidades e quero placas de Wi-Fi, Pix e Google com a minha marca..."
                    />
                  </div>
                </div>

                <div className={styles.formFooter}>
                  <p className={styles.formHint}>
                    <ShieldCheck size={14} aria-hidden="true" />
                    O site não processa pagamentos nem armazena estes dados. As informações vão
                    apenas para a conversa do WhatsApp.
                  </p>
                  <button type="submit" className="btn btn--primary btn--lg">
                    <Send size={18} aria-hidden="true" />
                    Enviar pelo WhatsApp
                  </button>
                </div>

                {lastUrl ? (
                  <div className={styles.successBox} role="status">
                    <CircleCheck size={19} aria-hidden="true" />
                    <div>
                      <strong>Mensagem pronta!</strong>
                      <p>
                        Se o WhatsApp não abriu em outra aba,{' '}
                        <a href={lastUrl} target="_blank" rel="noopener noreferrer">
                          clique aqui para abrir a conversa
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                ) : null}
              </form>
            </Reveal>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <Reveal>
              <Link to="/produtos" className="btn btn--secondary btn--sm">
                <Building2 size={16} aria-hidden="true" />
                Ver catálogo de kits e placas
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
