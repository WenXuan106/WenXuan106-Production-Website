import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import NotFound from "./pages/not-found";

const queryClient = new QueryClient();

// Noise and Scanline Background
const Environment = () => (
  <>
    <div className="noise-overlay" />
    <div className="scanline" />
  </>
);

// Glitch Text Component
const GlitchText = ({ text, className = "" }: { text: string; className?: string }) => (
  <span className={`glitch-text font-serif uppercase ${className}`} data-text={text}>
    {text}
  </span>
);

const Hero = () => {
  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "circOut" }}
        className="z-10 text-center"
      >
        <h1 className="text-7xl md:text-[10rem] leading-none font-bold text-primary tracking-tighter mix-blend-difference">
          <GlitchText text="ACID C/O" />
        </h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-6 text-sm md:text-xl tracking-[0.3em] text-muted-foreground uppercase"
        >
          Do not trust the surface.
        </motion.p>
      </motion.div>
      
      {/* Background graphic */}
      <motion.div 
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{ 
          rotate: { duration: 50, repeat: Infinity, ease: "linear" },
          scale: { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] rounded-full border border-primary/20 border-dashed pointer-events-none"
      />
      <motion.div 
        animate={{ 
          rotate: -360,
        }}
        transition={{ 
          duration: 40, repeat: Infinity, ease: "linear" 
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] md:w-[50vw] md:h-[50vw] rounded-full border border-primary/10 border-dotted pointer-events-none"
      />
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs tracking-widest text-primary/50 uppercase">Descend</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent"
        />
      </div>
    </section>
  );
};

const Manifesto = () => {
  return (
    <section className="py-32 px-6 md:px-20 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-serif text-primary mb-12 uppercase tracking-tight">The Movement</h2>
        <div className="space-y-8 text-lg md:text-2xl leading-relaxed text-muted-foreground font-sans">
          <p>
            We operate in the spaces they abandoned. The basements, the warehouses, the frequency ranges that slip beneath commercial radar.
          </p>
          <p>
            ACID C/O is not a brand. It is an ongoing sonic experiment. A collective of anonymous producers, visual artists, and architects of temporary autonomous zones.
          </p>
          <p className="text-foreground">
            No cameras. No guestlists. No compromises. Just the machine, the fog, and the relentless 303.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

const Events = () => {
  const events = [
    { date: "XX.XX.XX", title: "OPERATION: SUBTERRA", location: "COORDINATES SECURE", status: "TRANSMITTING" },
    { date: "XX.XX.XX", title: "FREQUENCY COLLAPSE", location: "WAREHOUSE 04", status: "CAPACITY REACHED" },
    { date: "XX.XX.XX", title: "ACID BAPTISM", location: "UNDISCLOSED", status: "AWAIT SIGNAL" },
  ];

  return (
    <section className="py-32 border-y border-border/50 bg-card/30 relative">
      <div className="px-6 md:px-20 max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-2xl text-primary mb-16 tracking-widest"
        >
          // TRANSMISSIONS
        </motion.h2>
        
        <div className="flex flex-col">
          {events.map((ev, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-border/50 last:border-0 cursor-pointer hover:bg-primary/5 transition-colors duration-500 px-4 -mx-4"
            >
              <div className="flex items-center gap-8 mb-4 md:mb-0">
                <span className="text-sm font-mono text-muted-foreground">{ev.date}</span>
                <span className="text-xl md:text-3xl font-serif text-foreground group-hover:text-primary transition-colors">{ev.title}</span>
              </div>
              <div className="flex flex-col items-start md:items-end gap-1">
                <span className="text-sm font-mono text-muted-foreground uppercase">{ev.location}</span>
                <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1">{ev.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Roster = () => {
  const artists = ["N3URO", "V0ID_WALKER", "ACID.TEK", "SYSTEM_FAILURE", "BETA_DECAY", "NULL_PTR"];
  
  return (
    <section className="py-32 px-6 md:px-20 max-w-6xl mx-auto overflow-hidden">
      <h2 className="text-2xl text-primary mb-16 tracking-widest">// OPERATIVES</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artists.map((artist, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="border border-border/50 p-6 relative group hover:border-primary/50 transition-colors"
          >
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors">{artist}</h3>
            <p className="text-xs text-muted-foreground mt-4 font-mono">STATUS: ACTIVE</p>
            <div className="mt-2 w-full h-1 bg-border/30 overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1 + Math.random(), ease: "easeOut" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Archive = () => {
  return (
    <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="px-6 md:px-20 max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <h2 className="text-4xl md:text-7xl font-serif uppercase font-bold tracking-tighter leading-none">The<br/>Archive</h2>
          <p className="text-sm font-mono mt-4 md:mt-0 font-bold max-w-xs">RECORDED ARTIFACTS FROM PREVIOUS OPERATIONS. PLAY AT MAXIMUM VOLUME.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((mix) => (
            <motion.div 
              key={mix}
              whileHover={{ scale: 0.98 }}
              className="bg-black text-primary p-6 cursor-pointer border border-transparent hover:border-primary transition-all"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-mono text-sm">TAPE_{mix.toString().padStart(3, '0')}</span>
                <span className="font-mono text-sm">60:00</span>
              </div>
              <h3 className="text-2xl font-serif uppercase">Operation {mix}</h3>
              <div className="flex items-center gap-4 mt-6">
                <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                  ▶
                </div>
                <div className="h-1 flex-1 bg-primary/20">
                  <div className="h-full w-0 bg-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Initiation = () => {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.toLowerCase() === "303") {
      setStatus("success");
    } else {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  return (
    <section className="py-40 px-6 flex items-center justify-center relative">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-md border border-border p-8 md:p-12 relative bg-card"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent" />
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-serif text-primary uppercase mb-2">Initiation</h2>
          <p className="text-sm font-mono text-muted-foreground">Enter the frequency.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="_ _ _"
            className="bg-transparent border-t-0 border-l-0 border-r-0 border-b border-border rounded-none text-center text-2xl tracking-[1em] focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/30 font-mono h-16"
          />
          <Button 
            type="submit" 
            variant="outline" 
            className="w-full font-mono uppercase tracking-widest border-border hover:bg-primary hover:text-black hover:border-primary transition-all rounded-none h-12"
          >
            Transmit
          </Button>
        </form>

        <AnimatePresence mode="wait">
          {status === "error" && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-destructive text-center mt-4 font-mono text-xs uppercase"
            >
              Access Denied. Signal Lost.
            </motion.p>
          )}
          {status === "success" && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary text-center mt-4 font-mono text-xs uppercase"
            >
              Signal acquired. Welcome to the underground.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border/50 text-center relative overflow-hidden">
      <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
        ACID C/O © {new Date().getFullYear()} // STAY UNDERGROUND
      </p>
    </footer>
  );
};

function Home() {
  // Force dark mode on body
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground selection:bg-primary selection:text-black font-sans">
      <Environment />
      <main className="relative z-10">
        <Hero />
        <Manifesto />
        <Events />
        <Archive />
        <Roster />
        <Initiation />
        <Footer />
      </main>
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

function App() {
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

export default App;
