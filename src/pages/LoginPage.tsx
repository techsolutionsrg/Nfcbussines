import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  Clock,
  Eye,
  EyeOff,
  Info,
  LockKeyhole,
  LogOut,
  Mail,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  User,
  UserPlus,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { SmartImage } from '../components/ui/SmartImage';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  SITE_NAME,
  WHATSAPP_DISPLAY,
} from '../config/site';
import { useCart } from '../context/CartContext';
import { getInitials } from '../lib/format';
import styles from './LoginPage.module.css';

/* -------------------------------------------------------------------------- */
/*  Autenticação mockada (100% no navegador)                                  */
/* -------------------------------------------------------------------------- */

type AuthMode = 'login' | 'register';

interface AuthUser {
  name: string;
  email: string;
}

interface SessionPayload extends AuthUser {
  remember: boolean;
  signedAt: string;
}

interface StoredUser extends AuthUser {
  passwordDigest: string;
}

const SESSION_KEY = 'nfc-bussines-session-v1';
const USERS_KEY = 'nfc-bussines-users-v1';

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
}

/** Digest apenas demonstrativo: evita guardar a senha em texto puro no navegador. */
function mockDigest(value: string): string {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Partial<AuthUser>;
  return typeof candidate.name === 'string' && typeof candidate.email === 'string';
}

function readUsers(): StoredUser[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is StoredUser =>
        isAuthUser(entry) &&
        typeof (entry as Partial<StoredUser>).passwordDigest === 'string',
    );
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]): void {
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Armazenamento indisponível: a conta vale apenas para esta sessão.
  }
}

function readSession(): SessionPayload | null {
  if (typeof window === 'undefined') return null;
  const sources: Array<Storage | undefined> = [
    window.sessionStorage,
    window.localStorage,
  ];
  for (const storage of sources) {
    if (!storage) continue;
    try {
      const raw = storage.getItem(SESSION_KEY);
      if (!raw) continue;
      const parsed: unknown = JSON.parse(raw);
      if (isAuthUser(parsed)) {
        const payload = parsed as Partial<SessionPayload>;
        return {
          name: payload.name ?? '',
          email: payload.email ?? '',
          remember: Boolean(payload.remember),
          signedAt: typeof payload.signedAt === 'string' ? payload.signedAt : new Date().toISOString(),
        };
      }
    } catch {
      // Ignora sessão corrompida e segue para a próxima origem.
    }
  }
  return null;
}

function persistSession(session: SessionPayload): void {
  try {
    if (session.remember) {
      window.sessionStorage.removeItem(SESSION_KEY);
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      window.localStorage.removeItem(SESSION_KEY);
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Sem armazenamento: a sessão continua ativa em memória.
  }
}

function clearSession(): void {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Nada a limpar.
  }
}

function nameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? 'Cliente';
  const words = local
    .replace(/[._-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1));
  return words.join(' ') || 'Cliente NFC';
}

function formatSessionDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'agora';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function passwordStrength(password: string): { score: 0 | 1 | 2 | 3; label: string } {
  if (!password) return { score: 0, label: 'Digite uma senha' };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Za-z]/.test(password) && /\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  if (password.length < 6) return { score: 1, label: 'Senha curta' };
  if (score <= 1) return { score: 1, label: 'Senha fraca' };
  if (score <= 2) return { score: 2, label: 'Senha média' };
  return { score: 3, label: 'Senha forte' };
}

const BENEFITS = [
  { icon: Smartphone, text: 'Acompanhe seus pedidos e orçamentos em um só lugar' },
  { icon: ShieldCheck, text: 'Ambiente demonstrativo: seus dados ficam no seu navegador' },
  { icon: Clock, text: 'Atendimento humano pelo WhatsApp para tirar dúvidas' },
] as const;

/* -------------------------------------------------------------------------- */
/*  Página                                                                    */
/* -------------------------------------------------------------------------- */

export function LoginPage() {
  const { totalItems, openCart } = useCart();
  const [mode, setMode] = useState<AuthMode>('login');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<SessionPayload | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const tabLoginRef = useRef<HTMLButtonElement | null>(null);
  const tabRegisterRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const existing = readSession();
    if (existing) {
      const { name: userName, email: userEmail, ...rest } = existing;
      setUser({ name: userName, email: userEmail });
      setSession({ name: userName, email: userEmail, ...rest });
    }
  }, []);

  const strength = useMemo(() => passwordStrength(password), [password]);
  const strengthClass =
    strength.score === 1
      ? styles.strengthWeak
      : strength.score === 2
        ? styles.strengthMedium
        : strength.score === 3
          ? styles.strengthStrong
          : '';

  const switchMode = (nextMode: AuthMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setErrors({});
    setFeedback(null);
    setPassword('');
    setConfirm('');
    setShowPassword(false);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextMode: AuthMode =
      event.key === 'ArrowRight' || event.key === 'End'
        ? 'register'
        : 'login';
    switchMode(nextMode);
    if (nextMode === 'login') tabLoginRef.current?.focus();
    else tabRegisterRef.current?.focus();
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (mode === 'register' && name.trim().length < 2) {
      next.name = 'Informe seu nome para criar a conta.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Informe um e-mail válido, como nome@email.com.';
    }
    if (password.length < 6) {
      next.password = 'A senha precisa ter pelo menos 6 caracteres.';
    } else if (mode === 'register' && !(/[A-Za-z]/.test(password) && /\d/.test(password))) {
      next.password = 'Use pelo menos uma letra e um número na senha.';
    }
    if (mode === 'register' && confirm !== password) {
      next.confirm = 'As senhas não conferem. Digite novamente.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const cleanEmail = email.trim().toLowerCase();
    const users = readUsers();

    if (mode === 'register') {
      if (users.some((entry) => entry.email === cleanEmail)) {
        setFeedback({
          type: 'error',
          text: 'Já existe uma conta demonstrativa com esse e-mail. Entre na aba “Entrar”.',
        });
        return;
      }
      const stored: StoredUser = {
        name: name.trim(),
        email: cleanEmail,
        passwordDigest: mockDigest(password),
      };
      writeUsers([...users, stored]);
      const newSession: SessionPayload = {
        name: stored.name,
        email: stored.email,
        remember,
        signedAt: new Date().toISOString(),
      };
      persistSession(newSession);
      setUser({ name: stored.name, email: stored.email });
      setSession(newSession);
      setPassword('');
      setConfirm('');
      setErrors({});
      setFeedback({ type: 'success', text: 'Conta demonstrativa criada com sucesso. Bem-vindo(a)!' });
      return;
    }

    const registered = users.find((entry) => entry.email === cleanEmail);
    if (registered && registered.passwordDigest !== mockDigest(password)) {
      setErrors({ password: 'Senha incorreta para esta conta demonstrativa.' });
      return;
    }

    const resolvedName = registered?.name ?? nameFromEmail(cleanEmail);
    const loginSession: SessionPayload = {
      name: resolvedName,
      email: cleanEmail,
      remember,
      signedAt: new Date().toISOString(),
    };
    persistSession(loginSession);
    setUser({ name: resolvedName, email: cleanEmail });
    setSession(loginSession);
    setPassword('');
    setConfirm('');
    setErrors({});
    setFeedback({ type: 'success', text: 'Login realizado com sucesso. Que bom ter você por aqui!' });
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
    setSession(null);
    setFeedback(null);
    setErrors({});
    setMode('login');
    setPassword('');
    setConfirm('');
  };

  return (
    <div className={`container ${styles.page}`}>
      <Seo
        title={`Minha conta — Área do cliente | ${SITE_NAME}`}
        description="Acesse sua conta demonstrativa da NFC Bussines para acompanhar pedidos e orçamentos de placas NFC personalizadas."
        path="/login"
        noindex
      />

      <div className={styles.layout}>
        <aside className={styles.brandPanel} aria-label="Sobre a área do cliente">
          <Link to="/" className={styles.brandLogo} aria-label="NFC Bussines — página inicial">
            <SmartImage imageKey="logo" alt="Logo da NFC Bussines" width={248} height={80} loading="eager" />
          </Link>

          <h1 className={styles.brandTitle}>
            Sua área na <span className="textAccent">NFC Bussines.</span>
          </h1>
          <p className={styles.brandLead}>
            Um espaço simples para acompanhar seus pedidos, orçamentos e projetos personalizados
            com a mesma praticidade de aproximar o celular da placa.
          </p>

          <ul className={styles.benefits}>
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <li key={benefit.text}>
                  <span className={styles.benefitIcon} aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  {benefit.text}
                </li>
              );
            })}
          </ul>

          <div className={styles.brandImage}>
            <div className={styles.brandImageFrame}>
              <SmartImage
                imageKey="combo"
                alt="Placas NFC Bussines de Google, Instagram e Pix em um combo"
                width={900}
                height={506}
              />
            </div>
          </div>
        </aside>

        <section className={styles.card} aria-labelledby="login-title">
          <div className={styles.demoBanner} role="note">
            <Info size={15} aria-hidden="true" />
            <span>
              <strong>Ambiente demonstrativo.</strong> O login é simulado e funciona apenas no seu
              navegador. Não use uma senha real de outros sites.
            </span>
          </div>

          {user ? (
            <>
              <span className="eyebrow">Sessão ativa</span>
              <h2 id="login-title" className={styles.formTitle}>
                Olá, {user.name.split(' ')[0]}! <span className="textAccent">Tudo conectado.</span>
              </h2>
              <p className={styles.formSubtitle}>
                Você está autenticado na área demonstrativa da NFC Bussines.
              </p>

              <div className={styles.profile}>
                <div className={styles.profileHead}>
                  <span className={styles.avatar} aria-hidden="true">
                    {getInitials(user.name)}
                  </span>
                  <div className={styles.profileInfo}>
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                    <span className={styles.badgeActive}>
                      <CircleCheck size={12} aria-hidden="true" />
                      Conta demonstrativa ativa
                    </span>
                  </div>
                </div>

                <ul className={styles.profileMeta}>
                  <li>
                    <ShieldCheck size={15} aria-hidden="true" />
                    {session?.remember
                      ? 'Sessão lembrada neste dispositivo (armazenada localmente).'
                      : 'Sessão temporária: encerra ao fechar a aba ou o navegador.'}
                  </li>
                  <li>
                    <Clock size={15} aria-hidden="true" />
                    Login realizado em {session ? formatSessionDate(session.signedAt) : 'agora'}.
                  </li>
                  {totalItems > 0 ? (
                    <li>
                      <ShoppingBag size={15} aria-hidden="true" />
                      Você tem {totalItems} {totalItems === 1 ? 'item' : 'itens'} na sacola aguardando
                      finalização.
                    </li>
                  ) : null}
                </ul>

                <div className={styles.profileActions}>
                  <Link to="/produtos" className="btn btn--primary">
                    Explorar produtos
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  {totalItems > 0 ? (
                    <button type="button" className="btn btn--secondary" onClick={openCart}>
                      <ShoppingBag size={17} aria-hidden="true" />
                      Abrir sacola
                    </button>
                  ) : null}
                  <button type="button" className="btn btn--ghost" onClick={handleLogout}>
                    <LogOut size={17} aria-hidden="true" />
                    Sair da conta
                  </button>
                </div>
              </div>

              <p className={styles.footerNote}>
                Pedidos e orçamentos são confirmados pela equipe no WhatsApp {WHATSAPP_DISPLAY}.
                Esta página não envia nem recebe dados de servidores.
              </p>
            </>
          ) : (
            <>
              <div
                className={styles.tabs}
                role="tablist"
                aria-label="Entrar ou criar conta"
                onKeyDown={handleTabKeyDown}
              >
                <button
                  ref={tabLoginRef}
                  type="button"
                  role="tab"
                  id="auth-tab-login"
                  aria-selected={mode === 'login'}
                  aria-controls="auth-panel"
                  tabIndex={mode === 'login' ? 0 : -1}
                  className={`${styles.tab} ${mode === 'login' ? styles.tabActive : ''}`.trim()}
                  onClick={() => switchMode('login')}
                >
                  Entrar
                </button>
                <button
                  ref={tabRegisterRef}
                  type="button"
                  role="tab"
                  id="auth-tab-register"
                  aria-selected={mode === 'register'}
                  aria-controls="auth-panel"
                  tabIndex={mode === 'register' ? 0 : -1}
                  className={`${styles.tab} ${mode === 'register' ? styles.tabActive : ''}`.trim()}
                  onClick={() => switchMode('register')}
                >
                  Criar conta
                </button>
              </div>

              <div
                id="auth-panel"
                role="tabpanel"
                aria-labelledby={mode === 'login' ? 'auth-tab-login' : 'auth-tab-register'}
              >
                <h2 id="login-title" className={styles.formTitle}>
                  {mode === 'login' ? (
                    <>
                      Bem-vindo de volta. <span className="textAccent">Conecte-se.</span>
                    </>
                  ) : (
                    <>
                      Crie sua conta. <span className="textAccent">Leva um instante.</span>
                    </>
                  )}
                </h2>
                <p className={styles.formSubtitle}>
                  {mode === 'login'
                    ? 'Entre para acompanhar seus pedidos e orçamentos de placas e kits NFC.'
                    : 'Cadastre-se para salvar seus dados e agilizar os próximos pedidos pelo WhatsApp.'}
                </p>

                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  {feedback ? (
                    <div
                      className={`${styles.alert} ${feedback.type === 'success' ? styles.alertSuccess : ''}`.trim()}
                      role={feedback.type === 'error' ? 'alert' : 'status'}
                    >
                      {feedback.type === 'success' ? (
                        <CircleCheck size={16} aria-hidden="true" />
                      ) : (
                        <CircleAlert size={16} aria-hidden="true" />
                      )}
                      {feedback.text}
                    </div>
                  ) : null}

                  {mode === 'register' ? (
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="auth-name">
                        Nome completo
                      </label>
                      <div className={styles.inputWrap}>
                        <User size={17} className={styles.inputIcon} aria-hidden="true" />
                        <input
                          id="auth-name"
                          name="name"
                          type="text"
                          className={styles.input}
                          value={name}
                          onChange={(event) => {
                            setName(event.target.value);
                            if (errors.name) setErrors((current) => ({ ...current, name: undefined }));
                          }}
                          placeholder="Como podemos te chamar?"
                          autoComplete="name"
                          aria-invalid={errors.name ? 'true' : undefined}
                          aria-describedby={errors.name ? 'auth-name-error' : undefined}
                        />
                      </div>
                      {errors.name ? (
                        <span id="auth-name-error" className={styles.error}>
                          <CircleAlert size={13} aria-hidden="true" />
                          {errors.name}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="auth-email">
                      E-mail
                    </label>
                    <div className={styles.inputWrap}>
                      <Mail size={17} className={styles.inputIcon} aria-hidden="true" />
                      <input
                        id="auth-email"
                        name="email"
                        type="email"
                        className={styles.input}
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
                        }}
                        placeholder="voce@email.com"
                        autoComplete="email"
                        inputMode="email"
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email ? 'auth-email-error' : undefined}
                      />
                    </div>
                    {errors.email ? (
                      <span id="auth-email-error" className={styles.error}>
                        <CircleAlert size={13} aria-hidden="true" />
                        {errors.email}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <div className={styles.labelRow}>
                      <label className={styles.label} htmlFor="auth-password">
                        Senha
                      </label>
                    </div>
                    <div className={styles.inputWrap}>
                      <LockKeyhole size={17} className={styles.inputIcon} aria-hidden="true" />
                      <input
                        id="auth-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        className={styles.input}
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          if (errors.password) {
                            setErrors((current) => ({ ...current, password: undefined }));
                          }
                        }}
                        placeholder={mode === 'register' ? 'Mínimo de 6 caracteres' : 'Sua senha'}
                        autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                        aria-invalid={errors.password ? 'true' : undefined}
                        aria-describedby={
                          errors.password
                            ? 'auth-password-error'
                            : mode === 'register'
                              ? 'auth-password-strength'
                              : undefined
                        }
                      />
                      <button
                        type="button"
                        className={styles.toggle}
                        onClick={() => setShowPassword((current) => !current)}
                        aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                        aria-pressed={showPassword}
                      >
                        {showPassword ? (
                          <EyeOff size={18} aria-hidden="true" />
                        ) : (
                          <Eye size={18} aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {mode === 'register' ? (
                      <div
                        id="auth-password-strength"
                        className={`${styles.strength} ${strengthClass}`.trim()}
                      >
                        <span className={styles.strengthBars} aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </span>
                        <span className={styles.strengthLabel} aria-live="polite">
                          {strength.label}
                        </span>
                      </div>
                    ) : null}

                    {errors.password ? (
                      <span id="auth-password-error" className={styles.error}>
                        <CircleAlert size={13} aria-hidden="true" />
                        {errors.password}
                      </span>
                    ) : null}
                  </div>

                  {mode === 'register' ? (
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="auth-confirm">
                        Confirmar senha
                      </label>
                      <div className={styles.inputWrap}>
                        <LockKeyhole size={17} className={styles.inputIcon} aria-hidden="true" />
                        <input
                          id="auth-confirm"
                          name="confirm"
                          type={showPassword ? 'text' : 'password'}
                          className={`${styles.input} ${styles.inputNoToggle}`}
                          value={confirm}
                          onChange={(event) => {
                            setConfirm(event.target.value);
                            if (errors.confirm) {
                              setErrors((current) => ({ ...current, confirm: undefined }));
                            }
                          }}
                          placeholder="Repita a senha"
                          autoComplete="new-password"
                          aria-invalid={errors.confirm ? 'true' : undefined}
                          aria-describedby={errors.confirm ? 'auth-confirm-error' : undefined}
                        />
                      </div>
                      {errors.confirm ? (
                        <span id="auth-confirm-error" className={styles.error}>
                          <CircleAlert size={13} aria-hidden="true" />
                          {errors.confirm}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  <div className={styles.rowBetween}>
                    <label className={styles.checkbox}>
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(event) => setRemember(event.target.checked)}
                      />
                      Lembrar de mim neste dispositivo
                    </label>
                    {mode === 'login' ? (
                      <a
                        href={buildWhatsAppUrl(
                          `Olá, NFC Bussines! Preciso de ajuda para acessar minha conta no site (${WHATSAPP_DISPLAY}).`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.forgotLink}
                      >
                        Esqueci minha senha
                      </a>
                    ) : null}
                  </div>

                  <button type="submit" className="btn btn--primary btn--lg btn--block">
                    {mode === 'login' ? (
                      <>
                        Entrar na minha conta
                        <ArrowRight size={18} aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <UserPlus size={18} aria-hidden="true" />
                        Criar conta demonstrativa
                      </>
                    )}
                  </button>

                  <p className={styles.demoHint}>
                    <MapPin size={14} aria-hidden="true" />
                    <span>
                      <strong>Dica para testar:</strong>{' '}
                      {mode === 'login'
                        ? 'qualquer e-mail válido e uma senha com 6 ou mais caracteres entram na conta demonstrativa.'
                        : 'use pelo menos uma letra e um número na senha. A conta fica salva apenas neste navegador.'}
                    </span>
                  </p>
                </form>
              </div>

              <p className={styles.footerNote}>
                Ao continuar, você concorda que este é um ambiente de demonstração. Para comprar
                placas, kits ou solicitar orçamentos, fale com a equipe pelo{' '}
                <a
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent)', fontWeight: 800 }}
                >
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
                .
              </p>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
