import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Router as WouterRouter, Switch, Route } from "wouter";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NotFound from "./pages/not-found";

const queryClient = new QueryClient();

// ─── Logo Loader ───────────────────────────────────────────────────────────────
const LogoLoader = ({ onDone }: { onDone: () => void }) => {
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
          <span className="logo-text">A-C-O</span>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="font-mono text-sm tracking-[0.3em] mt-3"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          acid capture operation.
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

// ─── Navbar ────────────────────────────────────────────────────────────────────
const Navbar = () => {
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
            A-C-O
          </span>
          <span
            className="font-mono text-xs ml-2 transition-colors duration-300"
            style={{ color: scrolled ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.5)" }}
          >
            acid capture operation.
          </span>
        </a>

        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          data-testid="button-menu-toggle"
          style={{ color: scrolled ? "#111" : "#fff" }}
          aria-label="Menu"
        >
          <span className={`ham-line ${menuOpen ? "open" : ""}`} />
          <span className={`ham-line ${menuOpen ? "open" : ""}`} />
          <span className={`ham-line ${menuOpen ? "open" : ""}`} />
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
                <a
                  href="https://www.youtube.com/@ACIDCAPTUREOPERATION-a-c-o"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="link-youtube"
                >
                  Youtube
                </a>
              </li>
              <li>
                <a
                  href="https://www.nicovideo.jp/user/132588425"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="link-nicovideo"
                >
                  Nico Nico Douga
                </a>
              </li>
              <li>
                <a href="#news" onClick={() => setMenuOpen(false)} data-testid="link-news">
                  News
                </a>
              </li>
              <li>
                <a href="#profile" onClick={() => setMenuOpen(false)} data-testid="link-profile">
                  A-C-O profile
                </a>
              </li>
            </ul>
            <div className="nav-social-row">
              <span className="font-mono text-xs text-gray-400 mb-2 block">A-C-O Official Account</span>
              <div className="flex gap-3">
                <a href="https://www.youtube.com/@ACIDCAPTUREOPERATION-a-c-o" target="_blank" rel="noreferrer" className="social-icon-sm" data-testid="link-social-youtube">YT</a>
                <a href="https://soundcloud.com/acid-c-o" target="_blank" rel="noreferrer" className="social-icon-sm" data-testid="link-social-soundcloud">SC</a>
                <a href="https://twitter.com/ACID_C_O" target="_blank" rel="noreferrer" className="social-icon-sm" data-testid="link-social-twitter">TW</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─── Hero ──────────────────────────────────────────────────────────────────────
const Hero = () => (
  <section className="hero-section" id="home">
    <div className="hero-bg" />
    <div className="hero-content">
      <motion.h1
        className="hero-title font-mono"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
      >
        A-C-O
      </motion.h1>
      <motion.p
        className="hero-subtitle font-mono"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        acid capture operation.
      </motion.p>
    </div>
  </section>
);

// ─── Streaming Section ─────────────────────────────────────────────────────────
const Streaming = () => (
  <motion.section
    className="content-section"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7 }}
  >
    <div className="section-inner">
      <div className="section-row">
        <h4 className="section-label font-mono">Streaming</h4>
      </div>
      <div className="section-body">
        <p className="body-text">
          「さくらゆら feat.夏色花梨 / ACID CAPTURE OPERATION」 (sakura yura ACID CAPTURE OPERATION, Natsuki Karin)
          がリリースされました！<br />
          <a
            href="https://linkco.re/aydUxSxQ"
            target="_blank"
            rel="noreferrer"
            className="text-link"
            data-testid="link-streaming-store"
          >
            配信やストア情報はこちらをご覧ください。
          </a>
        </p>
        <div className="divider" />
      </div>
    </div>
  </motion.section>
);

// ─── Release Art Section ───────────────────────────────────────────────────────
const ReleaseArt = () => (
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
        2024.04.20<br />release
      </motion.div>
    </div>
  </motion.section>
);

// ─── News ──────────────────────────────────────────────────────────────────────
const newsItems = [
  {
    date: "2024.04.21",
    type: "Release",
    content: (
      <>
        SoundCloudにSynthesizer V体験版で作った
        「さくらゆら(sakura yura)【Synthesizer V Saki ライト版を使用】」 を配信しました。
        元Verとはコーラスなどが違ったりしていていますので、ぜひ聴いてみてください。
        <br />
        <a
          href="https://soundcloud.com/acid-c-o/sakura-yurasynthesizer-v-saki"
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          こちらからご視聴いただけます
        </a>
      </>
    ),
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
    content: (
      <>
        <a href="#profile" className="text-link">A-C-O profile</a>のコンテンツを追加しました。
      </>
    ),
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
];

const News = () => (
  <section className="news-section" id="news">
    <motion.div
      className="section-inner"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
    >
      <p className="news-heading font-mono" data-testid="text-news-heading">NEWS</p>
      <div className="news-list">
        {newsItems.map((item, i) => (
          <div key={i} className="news-item" data-testid={`news-item-${i}`}>
            <h4 className="news-date font-mono">{item.date} / {item.type}</h4>
            <p className="body-text">{item.content}</p>
            <div className="divider" />
          </div>
        ))}
      </div>
    </motion.div>
  </section>
);

// ─── Profile ───────────────────────────────────────────────────────────────────
const Profile = () => (
  <section className="content-section" id="profile">
    <motion.div
      className="section-inner"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
    >
      <p className="news-heading font-mono">A-C-O PROFILE</p>
      <p className="body-text" style={{ marginBottom: "24px" }}>
        異世界からこの世に落ちてきた仲良し3人ユニットで軽音部のACID CAPTURE OPERATION。
        <br /><br />
        A-C-O is a 3-member light music club unit that fell into this world from another dimension.
        Producing original music that blends synthesizer sounds with bright vocal harmonies.
      </p>
      <div className="social-links" data-testid="social-links-profile">
        <a href="https://www.youtube.com/@ACIDCAPTUREOPERATION-a-c-o" target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-youtube">Youtube</a>
        <a href="https://soundcloud.com/acid-c-o" target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-soundcloud">SoundCloud</a>
        <a href="https://twitter.com/ACID_C_O" target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-twitter">Twitter / X</a>
        <a href="https://www.nicovideo.jp/user/132588425" target="_blank" rel="noreferrer" className="social-link-pill" data-testid="link-profile-nicovideo">Nico Nico Douga</a>
      </div>
      <div className="divider" />
    </motion.div>
  </section>
);

// ─── Back to Top ───────────────────────────────────────────────────────────────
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

// ─── Footer ────────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer className="site-footer">
    <div className="footer-social">
      <a href="https://www.youtube.com/@ACIDCAPTUREOPERATION-a-c-o" target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-youtube">YT</a>
      <a href="https://soundcloud.com/acid-c-o" target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-soundcloud">SC</a>
      <a href="https://twitter.com/ACID_C_O" target="_blank" rel="noreferrer" className="footer-icon" data-testid="link-footer-twitter">TW</a>
      <a href="#home" className="footer-icon" data-testid="link-footer-home">HM</a>
    </div>
    <p className="footer-copy font-mono">
      &copy; ACID CAPTURE OPERATION., All Rights Reserved.
    </p>
  </footer>
);

// ─── Home Page ─────────────────────────────────────────────────────────────────
function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="site-root">
      <AnimatePresence>{!loaded && <LogoLoader onDone={() => setLoaded(true)} />}</AnimatePresence>

      <Navbar />
      <main>
        <Hero />
        <Streaming />
        <ReleaseArt />
        <News />
        <Profile />
      </main>
      <BackToTop />
      <Footer />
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
