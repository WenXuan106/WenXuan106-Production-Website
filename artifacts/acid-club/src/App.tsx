import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Router as WouterRouter, Switch, Route } from "wouter";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NotFound from "./pages/not-found";

const queryClient = new QueryClient();

// ─── Countdown ───────────────────────────────────────────────────────────────────
const useCountdown = (targetDate: string) => {
  const [diff, setDiff] = useState({ d: 0, h: 0, m: 0, s: 0, expired: false });
  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const tick = () => {
      const now = Date.now();
      const delta = Math.max(0, target - now);
      if (delta <= 0) {
        setDiff({ d: 0, h: 0, m: 0, s: 0, expired: true });
        return;
      }
      const d = Math.floor(delta / 86400000);
      const h = Math.floor((delta % 86400000) / 3600000);
      const m = Math.floor((delta % 3600000) / 60000);
      const s = Math.floor((delta % 60000) / 1000);
      setDiff({ d, h, m, s, expired: false });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return diff;
};

const Countdown = ({ target, label }: { target: string; label: string }) => {
  const { d, h, m, s, expired } = useCountdown(target);
  const blocks = [
    { val: d, unit: "DAYS" },
    { val: h, unit: "HRS" },
    { val: m, unit: "MIN" },
    { val: s, unit: "SEC" },
  ];
  return (
    <motion.section
      id="countdown"
      className="countdown-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
    >
      <div className="countdown-inner">
        <p className="countdown-label font-mono">{label}</p>
        <div className="countdown-row">
          {blocks.map((b) => (
            <div className="countdown-block" key={b.unit}>
              <div className="countdown-glass">
                <span className="countdown-val font-mono">{String(b.val).padStart(2, "0")}</span>
                <span className="countdown-unit font-mono">{b.unit}</span>
              </div>
            </div>
          ))}
        </div>
        {expired && <p className="countdown-expired font-mono">RELEASED</p>}
      </div>
    </motion.section>
  );
};

// ─── Dot Navigation ─────────────────────────────────────────────────────────────
const DotNav = () => {
  const [active, setActive] = useState(0);
  const items = [
    { id: "home", label: "Home" },
    { id: "streaming", label: "Streaming" },
    { id: "countdown", label: "Countdown" },
    { id: "news", label: "News" },
    { id: "profile", label: "Profile" },
  ];

  useEffect(() => {
    const handle = () => {
      const y = window.scrollY + window.innerHeight / 3;
      let idx = 0;
      for (let i = 0; i < items.length; i++) {
        const el = document.getElementById(items[i].id);
        if (el && el.offsetTop <= y) idx = i;
      }
      setActive(idx);
    };
    window.addEventListener("scroll", handle);
    handle();
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <div className="dot-nav">
      {items.map((item, i) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`dot-nav-item ${active === i ? "active" : ""}`}
          title={item.label}
        >
          <span className="dot-nav-dot" />
          <span className="dot-nav-label font-mono">{item.label}</span>
        </a>
      ))}
    </div>
  );
};

// ─── Content schema ──────────────────────────────────────────────────────────────
interface NewsItem {
  date: string;
  type: string;
  content: string;
  link?: string;
  linkText?: string;
}

interface SiteContent {
  groupName: string;
  tagline: string;
  streamingLabel: string;
  streamingText: string;
  streamingLink: string;
  streamingLinkText: string;
  releaseDate: string;
  countdownTarget: string;
  countdownLabel: string;
  newsHeading: string;
  news: NewsItem[];
  profileHeading: string;
  profileText: string;
  youtubeUrl: string;
  spotifyUrl: string;
  appleMusicUrl: string;
  soundcloudUrl: string;
  twitterUrl: string;
  nicoUrl: string;
  copyright: string;
  heroBg?: string;
  releaseArtBg?: string;
  loaderLogo?: string;
}

const DEFAULT_CONTENT: SiteContent = {
  groupName: "Wen_Xuan106 Production",
  tagline: "wen_xuan106 production.",
  streamingLabel: "Streaming",
  streamingText:
    "「さくらゆら feat.夏色花梨 / ACID CAPTURE OPERATION」 (sakura yura ACID CAPTURE OPERATION, Natsuki Karin) がリリースされました！",
  streamingLink: "https://linkco.re/aydUxSxQ",
  streamingLinkText: "配信やストア情報はこちらをご覧ください。",
  releaseDate: "2024.04.20\nrelease",
  countdownTarget: "2024-12-31T00:00:00",
  countdownLabel: "NEXT DROP",
  newsHeading: "NEWS",
  news: [
    {
      date: "2024.04.21",
      type: "Release",
      content:
        "SoundCloudにSynthesizer V体験版で作った 「さくらゆら(sakura yura)【Synthesizer V Saki ライト版を使用】」 を配信しました。元Verとはコーラスなどが違ったりしていていますので、ぜひ聴いてみてください。",
      link: "https://soundcloud.com/acid-c-o/sakura-yurasynthesizer-v-saki",
      linkText: "こちらからご視聴いただけます",
    },
    {
      date: "2024.04.20",
      type: "Release",
      content:
        "「さくらゆら feat.夏色花梨 / ACID CAPTURE OPERATION」配信開始しました。YOUTUBEやニコニコ動画にはミュージックビデオが公開されていますので、そちらもぜひ楽しんでみてください！",
    },
    {
      date: "2024.04.12",
      type: "Profile",
      content: "Wen_Xuan106 profileのコンテンツを追加しました。",
    },
    {
      date: "2024.04.05",
      type: "Release",
      content:
        "さくらゆら feat.夏色花梨 by ACID CAPTURE OPERATION（sakura yura ACID CAPTURE OPERATION, Natsuki Karin）楽曲登録申請。リリース予定日:2024.04.20。apple music、Amazon music、Spotifyなどで一斉配信予定。ニコニコ動画やYOUTUBEでは、オリジナルMVが配信される予定です。",
    },
    {
      date: "2024.04.01",
      type: "Media",
      content:
        "ホームページ仮オープン。メニューは予定のコンテンツで現在は工事中です。コンテンツは完成次第ここでお知らせいたします。",
    },
  ],
  profileHeading: "Wen_Xuan106 PROFILE",
  profileText:
    "異世界からこの世に落ちてきた仲良し3人ユニットで軽音部のACID CAPTURE OPERATION。\n\nWen_Xuan106 is a 3-member light music club unit that fell into this world from another dimension. Producing original music that blends synthesizer sounds with bright vocal harmonies.",
  youtubeUrl: "https://www.youtube.com/@ACIDCAPTUREOPERATION-a-c-o",
  spotifyUrl: "",
  appleMusicUrl: "",
  soundcloudUrl: "https://soundcloud.com/acid-c-o",
  twitterUrl: "https://twitter.com/ACID_C_O",
  nicoUrl: "https://www.nicovideo.jp/user/132588425",
  copyright: "© ACID CAPTURE OPERATION., All Rights Reserved.",
};

const STORAGE_KEY = "aco_site_content";
const PASSWORD_KEY = "aco_edit_password";
const SESSION_KEY = "aco_edit_unlocked";
const DEFAULT_PASSWORD = "aco2024";

function loadContent(): SiteContent {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...DEFAULT_CONTENT, ...parsed, news: parsed.news ?? DEFAULT_CONTENT.news };
    }
  } catch { /* ignore */ }
  return DEFAULT_CONTENT;
}

function saveContent(c: SiteContent) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
}

function getPassword(): string {
  return localStorage.getItem(PASSWORD_KEY) ?? DEFAULT_PASSWORD;
}

function setPassword(p: string) {
  localStorage.setItem(PASSWORD_KEY, p);
}

function isSessionUnlocked(): boolean {
  return sessionStorage.getItem(SESSION_KEY) === "1";
}

function unlockSession() {
  sessionStorage.setItem(SESSION_KEY, "1");
}

// ─── Editable primitives ─────────────────────────────────────────────────────────
const EditableText = ({
  value, onChange, editing, className = "", multiline = false, placeholder = "Click to edit...", style,
}: {
  value: string; onChange: (v: string) => void; editing: boolean;
  className?: string; multiline?: boolean; placeholder?: string; style?: React.CSSProperties;
}) => {
  if (!editing) return <span className={className} style={style}>{value}</span>;
  if (multiline) {
    return (
      <textarea
        className={`editable-field editable-textarea ${className}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={style}
      />
    );
  }
  return (
    <input
      type="text"
      className={`editable-field editable-input ${className}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={style}
    />
  );
};

// ─── Image Upload ────────────────────────────────────────────────────────────────
const ImageUpload = ({
  label, value, onChange,
}: {
  label: string; value?: string; onChange: (dataUrl: string | undefined) => void;
}) => {
  const ref = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onChange(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="image-upload-block">
      <span className="image-upload-label">{label}</span>
      <div className="image-upload-row">
        <button className="image-upload-btn" onClick={() => ref.current?.click()} data-testid={`button-upload-${label.replace(/\s/g,'-').toLowerCase()}`}>
          {value ? "Change image" : "Upload image"}
        </button>
        {value && (
          <button className="image-remove-btn" onClick={() => onChange(undefined)} data-testid={`button-remove-${label.replace(/\s/g,'-').toLowerCase()}`}>
            Remove
          </button>
        )}
      </div>
      {value && <img src={value} alt="preview" className="image-upload-preview" />}
      <input ref={ref} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
    </div>
  );
};

// ─── Password Modal ───────────────────────────────────────────────────────────────
const PasswordModal = ({ onSuccess, onClose }: { onSuccess: () => void; onClose: () => void }) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value === getPassword()) {
      unlockSession();
      onSuccess();
    } else {
      setError(true);
      setValue("");
      setTimeout(() => setError(false), 1800);
    }
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-box"
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="modal-title font-mono">Enter password</h2>
        <p className="modal-sub font-mono">Edit mode is password protected.</p>
        <form onSubmit={handleSubmit} className="modal-form">
          <input
            type="password"
            className={`modal-input font-mono ${error ? "modal-input-error" : ""}`}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Password"
            autoFocus
            data-testid="input-edit-password"
          />
          {error && (
            <motion.p
              className="modal-error font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Incorrect password.
            </motion.p>
          )}
          <button type="submit" className="modal-submit font-mono" data-testid="button-password-submit">
            Unlock
          </button>
          <button type="button" className="modal-cancel font-mono" onClick={onClose} data-testid="button-password-cancel">
            Cancel
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

// ─── Site Branding Panel ────────────────────────────────────────────────────────
const SiteBrandingPanel = ({
  content,
  onChange,
}: {
  content: SiteContent;
  onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <div className="edit-extras-panel">
    <h3 className="change-pw-title font-mono">Site branding</h3>
    <ImageUpload
      label="Loader logo"
      value={content.loaderLogo}
      onChange={(v) => onChange({ loaderLogo: v })}
    />
  </div>
);

// ─── Change Password Panel ────────────────────────────────────────────────────────
const ChangePasswordPanel = () => {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const handleChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (current !== getPassword()) {
      setMsg({ text: "Current password is wrong.", ok: false });
    } else if (next.length < 4) {
      setMsg({ text: "New password must be at least 4 characters.", ok: false });
    } else if (next !== confirm) {
      setMsg({ text: "Passwords don't match.", ok: false });
    } else {
      setPassword(next);
      setCurrent(""); setNext(""); setConfirm("");
      setMsg({ text: "Password updated.", ok: true });
    }
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div className="change-pw-panel">
      <h3 className="change-pw-title font-mono">Change edit password</h3>
      <form onSubmit={handleChange} className="change-pw-form">
        <input type="password" className="editable-field editable-input" placeholder="Current password" value={current} onChange={(e) => setCurrent(e.target.value)} data-testid="input-current-password" />
        <input type="password" className="editable-field editable-input" placeholder="New password" value={next} onChange={(e) => setNext(e.target.value)} data-testid="input-new-password" />
        <input type="password" className="editable-field editable-input" placeholder="Confirm new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} data-testid="input-confirm-password" />
        <button type="submit" className="change-pw-submit font-mono" data-testid="button-change-password">Update password</button>
        {msg && <p className={`change-pw-msg font-mono ${msg.ok ? "change-pw-ok" : "change-pw-err"}`}>{msg.text}</p>}
      </form>
    </div>
  );
};

// ─── Logo Loader ──────────────────────────────────────────────────────────────────
const LogoLoader = ({
  name, tagline, loaderLogo,
}: {
  name: string; tagline: string; loaderLogo?: string;
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgb(4,4,4)] loader-fade-in">
      <div className="text-center">
        <div className="logo-mark">
          {loaderLogo ? (
            <img src={loaderLogo} alt="logo" className="loader-logo-img" />
          ) : (
            <span className="logo-text">{name}</span>
          )}
        </div>
        <p className="font-mono text-sm tracking-[0.3em] mt-3" style={{ color: "rgba(255,255,255,0.5)" }}>
          {tagline}
        </p>
        <div className="loader-bar" />
      </div>
    </div>
  );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────────
const Navbar = ({
  content, editing, onChange,
}: {
  content: SiteContent; editing: boolean; onChange: (patch: Partial<SiteContent>) => void;
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(4,4,4,0.75)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
        backdropFilter: scrolled ? "blur(16px) saturate(1.2)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px) saturate(1.2)" : "none",
      }}
    >
      <div className="nav-inner">
        <a href="#home" className="nav-logo" data-testid="link-home-logo">
          <span className="font-mono font-bold text-2xl tracking-wider transition-colors duration-300" style={{ color: "#fff" }}>
            {content.groupName}
          </span>
          <span className="font-mono text-xs ml-2 transition-colors duration-300" style={{ color: "rgba(255,255,255,0.5)" }}>
            {content.tagline}
          </span>
        </a>
        <div className="nav-desktop-links">
          <a href="#streaming" className="nav-link font-mono">Streaming</a>
          <a href="#countdown" className="nav-link font-mono">Countdown</a>
          <a href="#news" className="nav-link font-mono">News</a>
          <a href="#profile" className="nav-link font-mono">Profile</a>
        </div>
        <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} data-testid="button-menu-toggle" style={{ color: "#fff" }} aria-label="Menu">
          <span className="ham-line" />
          <span className="ham-line" />
          <span className="ham-line" />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="nav-dropdown" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            <ul>
              <li><a href={content.youtubeUrl} target="_blank" rel="noreferrer" data-testid="link-youtube">Youtube</a></li>
              <li><a href={content.nicoUrl} target="_blank" rel="noreferrer" data-testid="link-nicovideo">Nico Nico Douga</a></li>
              <li><a href="#streaming" onClick={() => setMenuOpen(false)} data-testid="link-streaming">Streaming</a></li>
              <li><a href="#countdown" onClick={() => setMenuOpen(false)} data-testid="link-countdown">Countdown</a></li>
              <li><a href="#news" onClick={() => setMenuOpen(false)} data-testid="link-news">News</a></li>
              <li><a href="#profile" onClick={() => setMenuOpen(false)} data-testid="link-profile">Wen_Xuan106 profile</a></li>
            </ul>
            {editing && (
              <div className="nav-edit-links">
                <p className="edit-hint">Edit countdown</p>
                <div className="edit-link-row"><label>Countdown label</label><input className="editable-field editable-input" value={content.countdownLabel} onChange={(e) => onChange({ countdownLabel: e.target.value })} /></div>
                <div className="edit-link-row"><label>Target date (ISO)</label><input className="editable-field editable-input" value={content.countdownTarget} onChange={(e) => onChange({ countdownTarget: e.target.value })} /></div>
                <p className="edit-hint">Edit social links</p>
                <div className="edit-link-row"><label>YouTube URL</label><input className="editable-field editable-input" value={content.youtubeUrl} onChange={(e) => onChange({ youtubeUrl: e.target.value })} /></div>
                <div className="edit-link-row"><label>Spotify URL</label><input className="editable-field editable-input" value={content.spotifyUrl} onChange={(e) => onChange({ spotifyUrl: e.target.value })} /></div>
                <div className="edit-link-row"><label>Apple Music URL</label><input className="editable-field editable-input" value={content.appleMusicUrl} onChange={(e) => onChange({ appleMusicUrl: e.target.value })} /></div>
                <div className="edit-link-row"><label>SoundCloud URL</label><input className="editable-field editable-input" value={content.soundcloudUrl} onChange={(e) => onChange({ soundcloudUrl: e.target.value })} /></div>
                <div className="edit-link-row"><label>Twitter/X URL</label><input className="editable-field editable-input" value={content.twitterUrl} onChange={(e) => onChange({ twitterUrl: e.target.value })} /></div>
                <div className="edit-link-row"><label>Nico Nico URL</label><input className="editable-field editable-input" value={content.nicoUrl} onChange={(e) => onChange({ nicoUrl: e.target.value })} /></div>
              </div>
            )}
            <div className="nav-social-row">
              <span className="font-mono text-xs text-gray-400 mb-2 block">Wen_Xuan106 Official Account</span>
              <div className="flex gap-3">
                <a href={content.youtubeUrl} target="_blank" rel="noreferrer" className="social-icon-sm" data-testid="link-social-youtube">YT</a>
                <a href={content.spotifyUrl} target="_blank" rel="noreferrer" className="social-icon-sm" data-testid="link-social-spotify">SP</a>
                <a href={content.appleMusicUrl} target="_blank" rel="noreferrer" className="social-icon-sm" data-testid="link-social-apple">AM</a>
                <a href={content.soundcloudUrl} target="_blank" rel="noreferrer" className="social-icon-sm" data-testid="link-social-soundcloud">SC</a>
                <a href={content.twitterUrl} target="_blank" rel="noreferrer" className="social-icon-sm" data-testid="link-social-twitter">TW</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────────
const Hero = ({
  content, editing, onChange,
}: {
  content: SiteContent; editing: boolean; onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <section className="hero-section" id="home">
    <div
      className="hero-bg"
      style={content.heroBg ? { backgroundImage: `url(${content.heroBg})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
    />
    {editing && (
      <div className="hero-image-upload">
        <ImageUpload label="Hero banner" value={content.heroBg} onChange={(v) => onChange({ heroBg: v })} />
      </div>
    )}
    <div className="hero-content">
      <motion.h1 className="hero-title font-mono" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }}>
        <EditableText value={content.groupName} onChange={(v) => onChange({ groupName: v })} editing={editing} className="hero-title font-mono" placeholder="Group name" />
      </motion.h1>
      <motion.p className="hero-subtitle font-mono" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
        <EditableText value={content.tagline} onChange={(v) => onChange({ tagline: v })} editing={editing} placeholder="Tagline" />
      </motion.p>
    </div>
  </section>
);

// ─── Streaming ────────────────────────────────────────────────────────────────────
const Streaming = ({
  content, editing, onChange,
}: {
  content: SiteContent; editing: boolean; onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <motion.section id="streaming" className="content-section" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }}>
    <div className="section-inner">
      <div className="section-row">
        <h4 className="section-label font-mono">
          <EditableText value={content.streamingLabel} onChange={(v) => onChange({ streamingLabel: v })} editing={editing} />
        </h4>
      </div>
      <div className="section-body">
        <p className="body-text">
          <EditableText value={content.streamingText} onChange={(v) => onChange({ streamingText: v })} editing={editing} multiline placeholder="Streaming text" />
          {!editing && (<><br /><a href={content.streamingLink} target="_blank" rel="noreferrer" className="text-link" data-testid="link-streaming-store">{content.streamingLinkText}</a></>)}
          {editing && (
            <span className="edit-row-group">
              <label className="edit-label">Link URL</label>
              <input className="editable-field editable-input" value={content.streamingLink} onChange={(e) => onChange({ streamingLink: e.target.value })} />
              <label className="edit-label">Link text</label>
              <input className="editable-field editable-input" value={content.streamingLinkText} onChange={(e) => onChange({ streamingLinkText: e.target.value })} />
            </span>
          )}
        </p>
        <div className="divider" />
      </div>
    </div>
  </motion.section>
);

// ─── Release Art ──────────────────────────────────────────────────────────────────
const ReleaseArt = ({
  content, editing, onChange,
}: {
  content: SiteContent; editing: boolean; onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <motion.section className="release-art-section" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9 }}>
    <div
      className="release-art-bg"
      style={content.releaseArtBg ? { backgroundImage: `url(${content.releaseArtBg})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
    />
    {editing && (
      <div className="release-art-upload">
        <ImageUpload label="Release art" value={content.releaseArtBg} onChange={(v) => onChange({ releaseArtBg: v })} />
      </div>
    )}
    <div className="release-art-overlay">
      <motion.div className="release-badge" initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.8 }} data-testid="text-release-date">
        {editing ? (
          <textarea
            className="editable-field editable-textarea"
            value={content.releaseDate}
            onChange={(e) => onChange({ releaseDate: e.target.value })}
            style={{ fontStyle: "italic", fontWeight: 700, fontSize: "inherit", lineHeight: 1.3 }}
          />
        ) : (
          content.releaseDate.split("\n").map((line, i, arr) => (
            <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
          ))
        )}
      </motion.div>
    </div>
  </motion.section>
);

// ─── News ─────────────────────────────────────────────────────────────────────────
const News = ({
  content, editing, onChange,
}: {
  content: SiteContent; editing: boolean; onChange: (patch: Partial<SiteContent>) => void;
}) => {
  const updateItem = (i: number, patch: Partial<NewsItem>) => {
    const news = [...content.news];
    news[i] = { ...news[i], ...patch };
    onChange({ news });
  };
  const addItem = () => onChange({ news: [{ date: "YYYY.MM.DD", type: "News", content: "Enter news content here..." }, ...content.news] });
  const removeItem = (i: number) => onChange({ news: content.news.filter((_, idx) => idx !== i) });

  return (
    <section className="news-section" id="news">
      <motion.div className="section-inner" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }}>
        <p className="news-heading font-mono" data-testid="text-news-heading">
          <EditableText value={content.newsHeading} onChange={(v) => onChange({ newsHeading: v })} editing={editing} />
        </p>
        {editing && (
          <button className="add-news-btn" onClick={addItem} data-testid="button-add-news">+ Add news item</button>
        )}
        <div className="news-list">
          {content.news.map((item, i) => (
            <div key={i} className="news-item" data-testid={`news-item-${i}`}>
              {editing ? (
                <div className="news-edit-block">
                  <div className="news-edit-row">
                    <input className="editable-field editable-input news-date-input" value={item.date} onChange={(e) => updateItem(i, { date: e.target.value })} placeholder="YYYY.MM.DD" />
                    <span className="news-edit-slash">/</span>
                    <input className="editable-field editable-input news-type-input" value={item.type} onChange={(e) => updateItem(i, { type: e.target.value })} placeholder="Type" />
                    <button className="remove-news-btn" onClick={() => removeItem(i)} data-testid={`button-remove-news-${i}`}>Remove</button>
                  </div>
                  <textarea className="editable-field editable-textarea news-content-input" value={item.content} onChange={(e) => updateItem(i, { content: e.target.value })} placeholder="News content..." />
                  <div className="news-edit-row" style={{ marginTop: 6 }}>
                    <input className="editable-field editable-input" value={item.link ?? ""} onChange={(e) => updateItem(i, { link: e.target.value })} placeholder="Link URL (optional)" />
                    <input className="editable-field editable-input" value={item.linkText ?? ""} onChange={(e) => updateItem(i, { linkText: e.target.value })} placeholder="Link text (optional)" />
                  </div>
                </div>
              ) : (
                <>
                  <h4 className="news-date font-mono">{item.date} / {item.type}</h4>
                  <p className="body-text">
                    {item.content}
                    {item.link && (<>{" "}<a href={item.link} target="_blank" rel="noreferrer" className="text-link">{item.linkText || item.link}</a></>)}
                  </p>
                </>
              )}
              <div className="divider" />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

// ─── Profile ──────────────────────────────────────────────────────────────────────
const Profile = ({
  content, editing, onChange,
}: {
  content: SiteContent; editing: boolean; onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <section className="content-section" id="profile">
    <motion.div className="section-inner" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }}>
      <p className="news-heading font-mono">
        <EditableText value={content.profileHeading} onChange={(v) => onChange({ profileHeading: v })} editing={editing} />
      </p>
      <p className="body-text" style={{ marginBottom: "24px", whiteSpace: "pre-line" }}>
        <EditableText value={content.profileText} onChange={(v) => onChange({ profileText: v })} editing={editing} multiline placeholder="Profile description..." />
      </p>
      <div className="social-links" data-testid="social-links-profile">
        <a href={content.youtubeUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-youtube">Youtube</a>
        <a href={content.spotifyUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-spotify">Spotify</a>
        <a href={content.appleMusicUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-apple">Apple Music</a>
        <a href={content.soundcloudUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-soundcloud">SoundCloud</a>
        <a href={content.twitterUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-twitter">Twitter / X</a>
        <a href={content.nicoUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-nicovideo">Nico Nico Douga</a>
      </div>
      <div className="divider" />
      {editing && <SiteBrandingPanel content={content} onChange={onChange} />}
      {editing && <ChangePasswordPanel />}
    </motion.div>
  </section>
);

// ─── Back to top ──────────────────────────────────────────────────────────────────
const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a href="#home" className="back-to-top font-mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} data-testid="link-back-to-top">
          Top
        </motion.a>
      )}
    </AnimatePresence>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────────
const Footer = ({
  content, editing, onChange,
}: {
  content: SiteContent; editing: boolean; onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <footer className="site-footer">
    <div className="footer-social">
      <a href={content.youtubeUrl} target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-youtube">YT</a>
      <a href={content.spotifyUrl} target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-spotify">SP</a>
      <a href={content.appleMusicUrl} target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-apple">AM</a>
      <a href={content.soundcloudUrl} target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-soundcloud">SC</a>
      <a href={content.twitterUrl} target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-twitter">TW</a>
      <a href="#home" className="footer-icon" data-testid="link-footer-home">HM</a>
    </div>
    <p className="footer-copy font-mono">
      <EditableText value={content.copyright} onChange={(v) => onChange({ copyright: v })} editing={editing} placeholder="Copyright text" />
    </p>
  </footer>
);

// ─── Edit FAB ─────────────────────────────────────────────────────────────────────
const EditFAB = ({
  editing, onEdit, onSave, onReset,
}: {
  editing: boolean; onEdit: () => void; onSave: () => void; onReset: () => void;
}) => (
  <div className="edit-fab-group">
    {editing ? (
      <>
        <button className="edit-fab edit-fab-save" onClick={onSave} data-testid="button-edit-save">Save</button>
        <button className="edit-fab edit-fab-reset" onClick={onReset} data-testid="button-edit-reset">Reset to defaults</button>
      </>
    ) : (
      <button className="edit-fab edit-fab-edit" onClick={onEdit} data-testid="button-edit-toggle">Edit</button>
    )}
  </div>
);

// ─── Home ─────────────────────────────────────────────────────────────────────────
function Home() {
  const [loaded, setLoaded] = useState(true);
  const [editing, setEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [content, setContent] = useState<SiteContent>(loadContent);

  const patch = useCallback((p: Partial<SiteContent>) => {
    setContent((prev) => ({ ...prev, ...p }));
  }, []);

  const handleEdit = () => {
    if (isSessionUnlocked()) {
      setEditing(true);
    } else {
      setShowPasswordModal(true);
    }
  };

  const handlePasswordSuccess = () => {
    setShowPasswordModal(false);
    setEditing(true);
  };

  const handleSave = () => {
    saveContent(content);
    setEditing(false);
  };

  const handleReset = () => {
    if (confirm("Reset all content to defaults? This cannot be undone.")) {
      saveContent(DEFAULT_CONTENT);
      setContent(DEFAULT_CONTENT);
      setEditing(false);
    }
  };

  return (
    <div className={`site-root ${editing ? "editing-mode" : ""}`}>
      {!loaded && <LogoLoader name={content.groupName} tagline={content.tagline} loaderLogo={content.loaderLogo} />}
      <AnimatePresence>
        {showPasswordModal && (
          <PasswordModal key="pw-modal" onSuccess={handlePasswordSuccess} onClose={() => setShowPasswordModal(false)} />
        )}
      </AnimatePresence>

      <Navbar content={content} editing={editing} onChange={patch} />
      <DotNav />
      <main>
        <Hero content={content} editing={editing} onChange={patch} />
        <Streaming content={content} editing={editing} onChange={patch} />
        <Countdown target={content.countdownTarget} label={content.countdownLabel} />
        <ReleaseArt content={content} editing={editing} onChange={patch} />
        <News content={content} editing={editing} onChange={patch} />
        <Profile content={content} editing={editing} onChange={patch} />
      </main>
      <BackToTop />
      <Footer content={content} editing={editing} onChange={patch} />
      <EditFAB editing={editing} onEdit={handleEdit} onSave={handleSave} onReset={handleReset} />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
