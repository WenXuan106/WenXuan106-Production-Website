import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Router as WouterRouter, Switch, Route } from "wouter";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NotFound from "./pages/not-found";

const queryClient = new QueryClient();

// ─── Content schema ─────────────────────────────────────────────────────────────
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
  newsHeading: string;
  news: NewsItem[];
  profileHeading: string;
  profileText: string;
  youtubeUrl: string;
  soundcloudUrl: string;
  twitterUrl: string;
  nicoUrl: string;
  copyright: string;
}

const DEFAULT_CONTENT: SiteContent = {
  groupName: "A-C-O",
  tagline: "acid capture operation.",
  streamingLabel: "Streaming",
  streamingText:
    "「さくらゆら feat.夏色花梨 / ACID CAPTURE OPERATION」 (sakura yura ACID CAPTURE OPERATION, Natsuki Karin) がリリースされました！",
  streamingLink: "https://linkco.re/aydUxSxQ",
  streamingLinkText: "配信やストア情報はこちらをご覧ください。",
  releaseDate: "2024.04.20\nrelease",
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
      content: "A-C-O profileのコンテンツを追加しました。",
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
  profileHeading: "A-C-O PROFILE",
  profileText:
    "異世界からこの世に落ちてきた仲良し3人ユニットで軽音部のACID CAPTURE OPERATION。\n\nA-C-O is a 3-member light music club unit that fell into this world from another dimension. Producing original music that blends synthesizer sounds with bright vocal harmonies.",
  youtubeUrl: "https://www.youtube.com/@ACIDCAPTUREOPERATION-a-c-o",
  soundcloudUrl: "https://soundcloud.com/acid-c-o",
  twitterUrl: "https://twitter.com/ACID_C_O",
  nicoUrl: "https://www.nicovideo.jp/user/132588425",
  copyright: "© ACID CAPTURE OPERATION., All Rights Reserved.",
};

const STORAGE_KEY = "aco_site_content";

function loadContent(): SiteContent {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...DEFAULT_CONTENT, ...parsed, news: parsed.news ?? DEFAULT_CONTENT.news };
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_CONTENT;
}

function saveContent(c: SiteContent) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
}

// ─── Editable primitives ────────────────────────────────────────────────────────
const EditableText = ({
  value,
  onChange,
  editing,
  className = "",
  multiline = false,
  placeholder = "Click to edit...",
  style,
}: {
  value: string;
  onChange: (v: string) => void;
  editing: boolean;
  className?: string;
  multiline?: boolean;
  placeholder?: string;
  style?: React.CSSProperties;
}) => {
  if (!editing) {
    return (
      <span className={className} style={style}>
        {value}
      </span>
    );
  }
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

// ─── Logo Loader ────────────────────────────────────────────────────────────────
const LogoLoader = ({ name, tagline, onDone }: { name: string; tagline: string; onDone: () => void }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "rgb(4,4,4)" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center"
      >
        <div className="logo-mark">
          <span className="logo-text">{name}</span>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="font-mono text-sm tracking-[0.3em] mt-3"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          {tagline}
        </motion.p>
        <motion.div
          className="loader-bar"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 1.5, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
};

// ─── Navbar ─────────────────────────────────────────────────────────────────────
const Navbar = ({
  content,
  editing,
  onChange,
}: {
  content: SiteContent;
  editing: boolean;
  onChange: (patch: Partial<SiteContent>) => void;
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
        background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.1)" : "none",
        backdropFilter: scrolled ? "blur(8px)" : "none",
      }}
    >
      <div className="nav-inner">
        <a href="#home" className="nav-logo" data-testid="link-home-logo">
          <span
            className="font-mono font-bold text-2xl tracking-wider transition-colors duration-300"
            style={{ color: scrolled ? "#111" : "#fff" }}
          >
            {content.groupName}
          </span>
          <span
            className="font-mono text-xs ml-2 transition-colors duration-300"
            style={{ color: scrolled ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.5)" }}
          >
            {content.tagline}
          </span>
        </a>

        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          data-testid="button-menu-toggle"
          style={{ color: scrolled ? "#111" : "#fff" }}
          aria-label="Menu"
        >
          <span className="ham-line" />
          <span className="ham-line" />
          <span className="ham-line" />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-dropdown"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <ul>
              <li>
                <a href={content.youtubeUrl} target="_blank" rel="noreferrer" data-testid="link-youtube">Youtube</a>
              </li>
              <li>
                <a href={content.nicoUrl} target="_blank" rel="noreferrer" data-testid="link-nicovideo">Nico Nico Douga</a>
              </li>
              <li>
                <a href="#news" onClick={() => setMenuOpen(false)} data-testid="link-news">News</a>
              </li>
              <li>
                <a href="#profile" onClick={() => setMenuOpen(false)} data-testid="link-profile">A-C-O profile</a>
              </li>
            </ul>
            {editing && (
              <div className="nav-edit-links">
                <p className="edit-hint">Edit social links below</p>
                <div className="edit-link-row">
                  <label>YouTube URL</label>
                  <input className="editable-field editable-input" value={content.youtubeUrl} onChange={(e) => onChange({ youtubeUrl: e.target.value })} />
                </div>
                <div className="edit-link-row">
                  <label>SoundCloud URL</label>
                  <input className="editable-field editable-input" value={content.soundcloudUrl} onChange={(e) => onChange({ soundcloudUrl: e.target.value })} />
                </div>
                <div className="edit-link-row">
                  <label>Twitter/X URL</label>
                  <input className="editable-field editable-input" value={content.twitterUrl} onChange={(e) => onChange({ twitterUrl: e.target.value })} />
                </div>
                <div className="edit-link-row">
                  <label>Nico Nico URL</label>
                  <input className="editable-field editable-input" value={content.nicoUrl} onChange={(e) => onChange({ nicoUrl: e.target.value })} />
                </div>
              </div>
            )}
            <div className="nav-social-row">
              <span className="font-mono text-xs text-gray-400 mb-2 block">A-C-O Official Account</span>
              <div className="flex gap-3">
                <a href={content.youtubeUrl} target="_blank" rel="noreferrer" className="social-icon-sm" data-testid="link-social-youtube">YT</a>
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

// ─── Hero ────────────────────────────────────────────────────────────────────────
const Hero = ({
  content,
  editing,
  onChange,
}: {
  content: SiteContent;
  editing: boolean;
  onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <section className="hero-section" id="home">
    <div className="hero-bg" />
    <div className="hero-content">
      <motion.h1
        className="hero-title font-mono"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
      >
        <EditableText
          value={content.groupName}
          onChange={(v) => onChange({ groupName: v })}
          editing={editing}
          className="hero-title font-mono"
          placeholder="Group name"
        />
      </motion.h1>
      <motion.p
        className="hero-subtitle font-mono"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <EditableText
          value={content.tagline}
          onChange={(v) => onChange({ tagline: v })}
          editing={editing}
          placeholder="Tagline"
        />
      </motion.p>
    </div>
  </section>
);

// ─── Streaming ───────────────────────────────────────────────────────────────────
const Streaming = ({
  content,
  editing,
  onChange,
}: {
  content: SiteContent;
  editing: boolean;
  onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <motion.section
    className="content-section"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7 }}
  >
    <div className="section-inner">
      <div className="section-row">
        <h4 className="section-label font-mono">
          <EditableText value={content.streamingLabel} onChange={(v) => onChange({ streamingLabel: v })} editing={editing} />
        </h4>
      </div>
      <div className="section-body">
        <p className="body-text">
          <EditableText
            value={content.streamingText}
            onChange={(v) => onChange({ streamingText: v })}
            editing={editing}
            multiline
            placeholder="Streaming text"
          />
          {!editing && (
            <>
              <br />
              <a href={content.streamingLink} target="_blank" rel="noreferrer" className="text-link" data-testid="link-streaming-store">
                {content.streamingLinkText}
              </a>
            </>
          )}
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

// ─── Release Art ─────────────────────────────────────────────────────────────────
const ReleaseArt = ({
  content,
  editing,
  onChange,
}: {
  content: SiteContent;
  editing: boolean;
  onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <motion.section
    className="release-art-section"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.9 }}
  >
    <div className="release-art-bg" />
    <div className="release-art-overlay">
      <motion.div
        className="release-badge"
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
        data-testid="text-release-date"
      >
        {editing ? (
          <textarea
            className="editable-field editable-textarea"
            value={content.releaseDate}
            onChange={(e) => onChange({ releaseDate: e.target.value })}
            style={{ fontStyle: "italic", fontWeight: 700, fontSize: "inherit", lineHeight: 1.3 }}
          />
        ) : (
          content.releaseDate.split("\n").map((line, i) => (
            <span key={i}>{line}{i < content.releaseDate.split("\n").length - 1 && <br />}</span>
          ))
        )}
      </motion.div>
    </div>
  </motion.section>
);

// ─── News ─────────────────────────────────────────────────────────────────────────
const News = ({
  content,
  editing,
  onChange,
}: {
  content: SiteContent;
  editing: boolean;
  onChange: (patch: Partial<SiteContent>) => void;
}) => {
  const updateNewsItem = (i: number, patch: Partial<NewsItem>) => {
    const news = [...content.news];
    news[i] = { ...news[i], ...patch };
    onChange({ news });
  };

  const addNewsItem = () => {
    onChange({
      news: [
        { date: "YYYY.MM.DD", type: "News", content: "Enter news content here..." },
        ...content.news,
      ],
    });
  };

  const removeNewsItem = (i: number) => {
    const news = content.news.filter((_, idx) => idx !== i);
    onChange({ news });
  };

  return (
    <section className="news-section" id="news">
      <motion.div
        className="section-inner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
      >
        <p className="news-heading font-mono" data-testid="text-news-heading">
          <EditableText value={content.newsHeading} onChange={(v) => onChange({ newsHeading: v })} editing={editing} />
        </p>

        {editing && (
          <button className="add-news-btn" onClick={addNewsItem} data-testid="button-add-news">
            + Add news item
          </button>
        )}

        <div className="news-list">
          {content.news.map((item, i) => (
            <div key={i} className="news-item" data-testid={`news-item-${i}`}>
              {editing ? (
                <div className="news-edit-block">
                  <div className="news-edit-row">
                    <input
                      className="editable-field editable-input news-date-input"
                      value={item.date}
                      onChange={(e) => updateNewsItem(i, { date: e.target.value })}
                      placeholder="YYYY.MM.DD"
                    />
                    <span className="news-edit-slash">/</span>
                    <input
                      className="editable-field editable-input news-type-input"
                      value={item.type}
                      onChange={(e) => updateNewsItem(i, { type: e.target.value })}
                      placeholder="Type"
                    />
                    <button className="remove-news-btn" onClick={() => removeNewsItem(i)} data-testid={`button-remove-news-${i}`}>
                      Remove
                    </button>
                  </div>
                  <textarea
                    className="editable-field editable-textarea news-content-input"
                    value={item.content}
                    onChange={(e) => updateNewsItem(i, { content: e.target.value })}
                    placeholder="News content..."
                  />
                  <div className="news-edit-row" style={{ marginTop: 6 }}>
                    <input
                      className="editable-field editable-input"
                      value={item.link ?? ""}
                      onChange={(e) => updateNewsItem(i, { link: e.target.value })}
                      placeholder="Link URL (optional)"
                    />
                    <input
                      className="editable-field editable-input"
                      value={item.linkText ?? ""}
                      onChange={(e) => updateNewsItem(i, { linkText: e.target.value })}
                      placeholder="Link text (optional)"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h4 className="news-date font-mono">{item.date} / {item.type}</h4>
                  <p className="body-text">
                    {item.content}
                    {item.link && (
                      <>
                        {" "}
                        <a href={item.link} target="_blank" rel="noreferrer" className="text-link">
                          {item.linkText || item.link}
                        </a>
                      </>
                    )}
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
  content,
  editing,
  onChange,
}: {
  content: SiteContent;
  editing: boolean;
  onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <section className="content-section" id="profile">
    <motion.div
      className="section-inner"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
    >
      <p className="news-heading font-mono">
        <EditableText value={content.profileHeading} onChange={(v) => onChange({ profileHeading: v })} editing={editing} />
      </p>
      <p className="body-text" style={{ marginBottom: "24px", whiteSpace: "pre-line" }}>
        <EditableText
          value={content.profileText}
          onChange={(v) => onChange({ profileText: v })}
          editing={editing}
          multiline
          placeholder="Profile description..."
        />
      </p>
      <div className="social-links" data-testid="social-links-profile">
        <a href={content.youtubeUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-youtube">Youtube</a>
        <a href={content.soundcloudUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-soundcloud">SoundCloud</a>
        <a href={content.twitterUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-twitter">Twitter / X</a>
        <a href={content.nicoUrl} target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-nicovideo">Nico Nico Douga</a>
      </div>
      <div className="divider" />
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
        <motion.a
          href="#home"
          className="back-to-top font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-testid="link-back-to-top"
        >
          Top
        </motion.a>
      )}
    </AnimatePresence>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────────
const Footer = ({
  content,
  editing,
  onChange,
}: {
  content: SiteContent;
  editing: boolean;
  onChange: (patch: Partial<SiteContent>) => void;
}) => (
  <footer className="site-footer">
    <div className="footer-social">
      <a href={content.youtubeUrl} target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-youtube">YT</a>
      <a href={content.soundcloudUrl} target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-soundcloud">SC</a>
      <a href={content.twitterUrl} target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-twitter">TW</a>
      <a href="#home" className="footer-icon" data-testid="link-footer-home">HM</a>
    </div>
    <p className="footer-copy font-mono">
      <EditableText
        value={content.copyright}
        onChange={(v) => onChange({ copyright: v })}
        editing={editing}
        placeholder="Copyright text"
      />
    </p>
  </footer>
);

// ─── Edit FAB ─────────────────────────────────────────────────────────────────────
const EditFAB = ({
  editing,
  onToggle,
  onReset,
}: {
  editing: boolean;
  onToggle: () => void;
  onReset: () => void;
}) => (
  <div className="edit-fab-group">
    <button
      className={`edit-fab ${editing ? "edit-fab-save" : "edit-fab-edit"}`}
      onClick={onToggle}
      data-testid="button-edit-toggle"
    >
      {editing ? "Save" : "Edit"}
    </button>
    {editing && (
      <button className="edit-fab edit-fab-reset" onClick={onReset} data-testid="button-edit-reset">
        Reset
      </button>
    )}
  </div>
);

// ─── Home ─────────────────────────────────────────────────────────────────────────
function Home() {
  const [loaded, setLoaded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState<SiteContent>(loadContent);

  const patch = useCallback((p: Partial<SiteContent>) => {
    setContent((prev) => ({ ...prev, ...p }));
  }, []);

  const handleToggle = () => {
    if (editing) {
      saveContent(content);
    }
    setEditing((e) => !e);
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
      <AnimatePresence>
        {!loaded && <LogoLoader name={content.groupName} tagline={content.tagline} onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      <Navbar content={content} editing={editing} onChange={patch} />

      <main>
        <Hero content={content} editing={editing} onChange={patch} />
        <Streaming content={content} editing={editing} onChange={patch} />
        <ReleaseArt content={content} editing={editing} onChange={patch} />
        <News content={content} editing={editing} onChange={patch} />
        <Profile content={content} editing={editing} onChange={patch} />
      </main>

      <BackToTop />
      <Footer content={content} editing={editing} onChange={patch} />
      <EditFAB editing={editing} onToggle={handleToggle} onReset={handleReset} />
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
