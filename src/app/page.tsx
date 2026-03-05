"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// Estrutura de dados para o painel lateral
type DrawerItem = {
  id: string;
  title: string;
  src: string;
  desc: string;
  bgColor: string;
  textColor: string;
};

const drawerData: Record<string, DrawerItem> = {
  mel: { id: "mel", title: "Sideshow Mel", src: "/mel.png", desc: "WASHED UP AND COMPLETELY OUT OF HIS MIND. HE HASN'T SLEPT SINCE 1998.", bgColor: "bg-white", textColor: "text-black" },
  krusty: { id: "krusty", title: "Krusty", src: "/krusty.png", desc: "OUR 'BELOVED' HEADLINER. HE'S ONLY DOING THIS TO PAY OFF A MASSIVE GAMBLING DEBT.", bgColor: "bg-bart", textColor: "text-black" },
  hotDrink: { id: "hotDrink", title: "Flaming Moe", src: "/hotDrink.png", desc: "A PROPRIETARY BLEND OF BOTTOM-SHELF LIQUOR AND COUGH SYRUP. HIGHLY FLAMMABLE.", bgColor: "bg-marge", textColor: "text-white" },
  chemicalDrink: { id: "chemicalDrink", title: "Inspector's Nightmare", src: "/chemicalDrink.png", desc: "DON'T ASK WHAT'S IN IT. IF IT GLOWS, IT'S GOOD FOR YOU. PROBABLY.", bgColor: "bg-springfield", textColor: "text-black" },
  mixer: { id: "mixer", title: "The Mixer", src: "/mixer.png", desc: "HE HATES YOU, HE HATES THIS BAR, AND HE ABSOLUTELY HATES MIXING YOUR DRINKS.", bgColor: "bg-black", textColor: "text-white" },
  qc: { id: "qc", title: "The QC", src: "/qc.jpeg", desc: "QUALITY CONTROL IS JUST DRINKING UNTIL YOU CAN'T FEEL FEELINGS ANYMORE.", bgColor: "bg-krusty", textColor: "text-white" },
};

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [selectedItem, setSelectedItem] = useState<DrawerItem | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Previne o scroll da página quando o painel estiver aberto
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedItem]);

  if (!isMounted) return null;

  return (
    <main className="min-h-screen bg-white font-sans selection:bg-krusty selection:text-white overflow-x-hidden">
      
      {/* --- SIDE PANEL (DRAWER) --- */}
      <AnimatePresence>
        {selectedItem && (
          <>
            {/* Backdrop / Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm cursor-pointer"
            />
            
            {/* The Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className={`fixed top-0 right-0 h-full w-full md:w-[500px] z-50 border-l-[10px] border-black shadow-[-20px_0_0_0_rgba(0,0,0,1)] flex flex-col ${selectedItem.bgColor} ${selectedItem.textColor}`}
            >
              {/* Header / Close Button */}
              <div className="p-6 flex justify-between items-center border-b-[6px] border-black bg-white text-black shrink-0">
                <span className="font-black text-2xl uppercase tracking-widest">Dossier</span>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="font-black text-3xl uppercase border-4 border-black px-4 py-1 bg-krusty text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[6px] active:translate-y-[6px] transition-all"
                >
                  X
                </button>
              </div>

              {/* Drawer Content */}
              <div className="p-8 overflow-y-auto flex-1 flex flex-col">
                <div className="bg-white border-[6px] border-black aspect-square w-full relative overflow-hidden mb-8 shadow-brutal rotate-1">
                  <Image src={selectedItem.src} alt={selectedItem.title} fill className="object-cover" />
                </div>
                {/* REMOVIDO drop-shadow PARA MELHORAR A LEITURA */}
                <h2 className="text-6xl font-black uppercase italic mb-6 leading-none [-webkit-text-stroke:2px_black]">
                  {selectedItem.title}
                </h2>
                <div className="bg-white text-black p-6 border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-1">
                  <p className="font-black text-xl uppercase leading-tight italic">
                    "{selectedItem.desc}"
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION: THE DUMP --- */}
      <section className="w-full h-screen bg-marge flex flex-col items-center justify-center relative overflow-hidden border-b-[10px] border-black">
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-16 -left-16 w-64 h-64 border-[4px] border-black bg-springfield rounded-full flex items-center justify-center z-0"
        >
          <span className="font-black text-black text-xl uppercase italic tracking-tighter">No Refunds</span>
        </motion.div>

        <div className="relative z-10 flex flex-col items-center select-none scale-90 md:scale-100">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-krusty border-[4px] border-black px-6 py-1 mb-[-20px] z-30 shadow-brutal -rotate-3"
          >
            <span className="text-xl md:text-3xl font-black uppercase italic text-white">
              RUN FROM THE
            </span>
          </motion.div>

          <div className="relative">
            <motion.h1 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 10, stiffness: 100, delay: 0.5 }}
              className="text-[35vw] md:text-[25vw] font-black uppercase leading-[0.7] text-springfield drop-shadow-[20px_20px_0px_rgba(0,0,0,1)] tracking-tighter italic"
              style={{ WebkitTextStroke: "6px black" }}
            >
              DUMP
            </motion.h1>

            <motion.div
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 1, rotate: 15 }}
              transition={{ delay: 1, type: "spring" }}
              className="absolute -right-8 bottom-0 bg-white border-[4px] border-black px-6 py-2 shadow-brutal rotate-[15deg] z-40"
            >
              <span className="text-2xl md:text-5xl font-black uppercase italic text-black">
                LIVE!
              </span>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-12 bg-black text-springfield px-8 py-4 font-black text-2xl md:text-4xl uppercase italic text-center"
          >
            "COLD BEER, TERRIBLE JOKES"
          </motion.div>
        </div>

        <motion.div 
          initial={{ y: 200 }}
          animate={{ y: 0 }}
          transition={{ delay: 1.5, type: "spring" }}
          className="mt-16 z-20"
        >
          <button className="brutal-btn text-3xl md:text-6xl hover:bg-white hover:text-black transition-all cursor-pointer">
            GIVE ME YOUR MONEY!
          </button>
        </motion.div>

        <div className="absolute bottom-0 w-full bg-black py-4 overflow-hidden whitespace-nowrap border-t-[4px] border-black">
          <div className="animate-marquee font-black text-springfield uppercase text-2xl tracking-tighter">
            NEXT SHOW: KRUSTY THE CLOWN • DO NOT FEED THE COMEDIANS • 2 DRINK MINIMUM • WELCOME TO THE DUMP •&nbsp;
            NEXT SHOW: KRUSTY THE CLOWN • DO NOT FEED THE COMEDIANS • 2 DRINK MINIMUM • WELCOME TO THE DUMP •&nbsp;
          </div>
        </div>
      </section>

      {/* --- LINEUP SECTION --- */}
      <section className="py-24 bg-white border-b-[10px] border-black px-4">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <h2 className="text-6xl md:text-8xl font-black uppercase italic mb-16 underline decoration-bart decoration-8 underline-offset-8">
            Tonight's Lineup
          </h2>
          
          <div className="flex flex-wrap justify-center gap-12">
            <motion.div 
              onClick={() => setSelectedItem(drawerData.mel)}
              whileHover={{ scale: 1.05, rotate: 2 }} 
              className="brutal-card p-6 w-80 group cursor-pointer"
            >
              <div className="bg-black border-4 border-black h-56 mb-4 relative overflow-hidden">
                <Image src="/mel.png" alt="Sideshow Mel" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
              </div>
              <h3 className="font-black text-3xl italic uppercase border-b-4 border-black pb-2 mb-2">Sideshow Mel</h3>
              <p className="font-bold text-sm uppercase bg-black text-white px-2 py-1 inline-block">Sold Out / 8:00 PM</p>
            </motion.div>

            <motion.div 
              onClick={() => setSelectedItem(drawerData.krusty)}
              whileHover={{ scale: 1.05, rotate: -2 }} 
              className="brutal-card p-6 w-80 bg-bart group cursor-pointer"
            >
              <div className="bg-white border-4 border-black h-56 mb-4 relative overflow-hidden">
                 <Image src="/krusty.png" alt="Krusty" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
              </div>
              <h3 className="font-black text-3xl italic uppercase border-b-4 border-black pb-2 mb-2">Krusty</h3>
              <p className="font-bold text-sm uppercase bg-black text-white px-2 py-1 inline-block">Headliner / 10:00 PM</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- DRINK MENU --- */}
      <section className="py-24 bg-bart border-b-[10px] border-black px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black uppercase italic text-white mb-16 drop-shadow-[8px_8px_0px_rgba(0,0,0,1)]">
            The Thirst<br/>Quenchers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              onClick={() => setSelectedItem(drawerData.hotDrink)}
              whileHover={{ scale: 1.05, rotate: -2 }} 
              className="brutal-card bg-marge p-8 flex flex-col md:flex-row gap-6 relative group cursor-pointer"
            >
              <div className="absolute top-2 right-2 bg-krusty text-white font-black px-3 py-1 text-xs uppercase rotate-12 border-2 border-black z-10">Top Seller</div>
              <div className="w-full md:w-32 h-40 bg-white border-4 border-black shrink-0 relative overflow-hidden">
                <Image src="/hotDrink.png" alt="Flaming Moe" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
              </div>
              <div>
                <h4 className="font-black text-3xl uppercase italic mb-2">Flaming Moe</h4>
                <p className="font-bold text-sm leading-tight mb-4">IT’S LITERALLY ON FIRE. WE DON'T KNOW WHY. DON'T ASK QUESTIONS, JUST DRINK.</p>
                <span className="bg-black text-springfield font-black px-4 py-2 text-2xl">$12.99</span>
              </div>
            </motion.div>

            <motion.div 
              onClick={() => setSelectedItem(drawerData.chemicalDrink)}
              whileHover={{ scale: 1.05, rotate: 2 }} 
              className="brutal-card bg-springfield p-8 flex flex-col md:flex-row gap-6 relative group cursor-pointer"
            >
              <div className="w-full md:w-32 h-40 bg-krusty border-4 border-black shrink-0 relative overflow-hidden">
                <Image src="/chemicalDrink.png" alt="Health Inspector's Nightmare" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
              </div>
              <div>
                <h4 className="font-black text-3xl uppercase italic mb-2 leading-none text-balance">Health Inspector's Nightmare</h4>
                <p className="font-bold text-sm leading-tight mb-4">SERVED IN A CHIPPED MUG. THE COLOR COMES FROM INDUSTRIAL DETERGENT.</p>
                <span className="bg-black text-white font-black px-4 py-2 text-2xl">$9.50</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- THE CREW SECTION --- */}
      <section className="py-24 bg-white border-b-[10px] border-black px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-6xl md:text-8xl font-black uppercase italic mb-16 underline decoration-springfield decoration-8">The Misfits</h2>
          <div className="flex flex-wrap justify-center gap-8">
            
            <motion.div 
              onClick={() => setSelectedItem(drawerData.mixer)}
              whileHover={{ y: -10 }} 
              className="w-64 group cursor-pointer"
            >
              <div className="bg-black aspect-square border-4 border-black mb-4 relative overflow-hidden">
                <Image src="/mixer.png" alt="The Mixer" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
              </div>
              <h4 className="font-black text-2xl uppercase italic">The Mixer</h4>
            </motion.div>
            
            <motion.div whileHover={{ y: -10 }} className="w-64 rotate-3">
              <div className="bg-springfield aspect-square border-4 border-black mb-4 flex items-center justify-center italic font-black text-6xl">?</div>
              <h4 className="font-black text-2xl uppercase italic">The Janitor</h4>
            </motion.div>
            
            <motion.div 
              onClick={() => setSelectedItem(drawerData.qc)}
              whileHover={{ y: -10 }} 
              className="w-64 -rotate-2 group cursor-pointer"
            >
              <div className="bg-krusty aspect-square border-4 border-black mb-4 relative overflow-hidden">
                <Image src="/qc.jpeg" alt="The QC" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
              </div>
              <h4 className="font-black text-2xl uppercase italic">The QC</h4>
            </motion.div>

          </div>
        </div>
      </section>

      {/* --- HECKLER'S CORNER --- */}
      <section className="py-24 bg-black relative overflow-hidden min-h-[600px] border-b-[10px] border-black">
        <div className="absolute top-10 left-10 opacity-20 pointer-events-none select-none">
           <h2 className="text-[15vw] font-black uppercase italic text-white leading-none">SHUT UP!</h2>
        </div>
        <div className="max-w-6xl mx-auto relative z-10 px-4">
          <h2 className="text-5xl md:text-7xl font-black uppercase italic text-springfield mb-20 text-center">Heckler's Corner</h2>
          <div className="relative h-[400px]">
            <motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} className="absolute top-0 left-0 md:left-10 brutal-card bg-white p-6 max-w-sm rotate-[-5deg] cursor-move">
              <p className="font-black text-lg italic uppercase leading-tight">"The comedian was so bad I actually enjoyed it. 10/10 would boo again."</p>
              <span className="block mt-4 font-bold text-xs uppercase text-krusty">- Angry Gus</span>
            </motion.div>
            <motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} className="absolute top-20 right-0 md:right-20 brutal-card bg-marge p-6 max-w-sm rotate-[3deg] cursor-move text-white">
              <p className="font-black text-lg italic uppercase leading-tight">"I came for the jokes, I stayed because my car got towed. BEST NIGHT EVER."</p>
              <span className="block mt-4 font-bold text-xs uppercase text-black">- Homer J.</span>
            </motion.div>
            <motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 brutal-card bg-springfield p-6 max-w-sm rotate-[-2deg] cursor-move">
              <p className="font-black text-lg italic uppercase leading-tight">"Don't order the special. I think it winked at me."</p>
              <span className="block mt-4 font-bold text-xs uppercase text-krusty">- Comic Book Guy</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- FOOTER: THE DUMP --- */}
      <footer className="w-full bg-springfield py-20 px-6 flex flex-col items-center border-t-[10px] border-black">
        <div className="flex flex-col md:flex-row justify-between w-full max-w-6xl gap-12">
          <div className="flex-1">
            <h2 className="text-7xl md:text-9xl font-black uppercase italic leading-none mb-4">THE DUMP</h2>
            <p className="font-bold text-sm uppercase tracking-tighter max-w-xs">© 2026 NO ENTERTAINMENT CO. WE ARE NOT RESPONSIBLE FOR ANY LOSS OF DIGNITY.</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-black text-xl uppercase mb-4 underline decoration-4">NAVIGATION</h4>
            <a href="#" className="font-bold uppercase hover:bg-black hover:text-white transition-all inline-block px-1">TICKETS</a>
            <a href="#" className="font-bold uppercase hover:bg-black hover:text-white transition-all inline-block px-1">DRINKS</a>
            <a href="#" className="font-bold uppercase hover:bg-black hover:text-white transition-all inline-block px-1">HECKLERS</a>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-black text-xl uppercase mb-4 underline decoration-4">FOLLOW</h4>
            <a href="https://www.linkedin.com/in/leonardo-gaertner-93a087245/" target="_blank" rel="noopener noreferrer" className="font-bold uppercase hover:text-krusty transition-all">LINKEDIN</a>
          </div>
        </div>
        <div className="mt-20 border-t-4 border-black w-full pt-8 text-center">
          <p className="font-black text-[10px] uppercase tracking-[0.5em]">
            DESIGNED BY <span className="text-krusty">LEONARDO GAERTNER</span>
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </main>
  );
}