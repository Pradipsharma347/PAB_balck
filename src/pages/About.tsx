import { motion } from 'motion/react';
import { Target, Eye, Sparkles, Award, Globe, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const missionValues = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'To empower organizations and individuals through innovative digital solutions that bridge the gap between ideas and reality.',
    color: 'bg-blue-500'
  },
  {
    icon: Eye,
    title: 'Our Vision',
    desc: 'To be the leading global provider of creative technology solutions, setting benchmarks for quality and user-centric design.',
    color: 'bg-purple-500'
  },
  {
    icon: Sparkles,
    title: 'Our Values',
    desc: 'Excellence, Integrity, and Continuous Innovation are the core pillars that guide every decision and project at PAB Tech.',
    color: 'bg-amber-500'
  }
];

export default function About() {
  return (
    <div className="space-y-32 mb-20 px-6 overflow-hidden">
      {/* Hero */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center pt-20 relative">
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />

        <motion.div
           initial={{ opacity: 0, x: -30 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.6 }}
           className="space-y-6 relative z-10"
        >
          <div className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold">
            // OUR GENESIS & LEGACY
          </div>
          <h1 className="text-6xl lg:text-[100px] font-black uppercase tracking-tighter leading-[0.85]">
            INNOVATORS BY <span className="text-outline">CHOICE</span>
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed font-medium pt-4">
            Founded in 2021, PAB Tech began with a simple mission: to provide high-quality digital services that genuinely solve problems. What started as a small team of passionate developers has grown into a multi-disciplinary tech hub.
          </p>
          <div className="flex gap-4 pt-6">
             <Link to="/contact">
               <Button size="lg" className="rounded-full px-10 h-14 bg-white text-black hover:bg-blue-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest border-none">Work with us</Button>
             </Link>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="relative"
        >
           <div className="rounded-2xl overflow-hidden border-4 border-zinc-900 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2071" alt="Our Team" referrerPolicy="no-referrer" />
           </div>
           <div className="absolute -bottom-10 -left-6 bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl space-y-1 hidden sm:block">
              <p className="text-4xl font-black text-white font-mono">03+</p>
              <p className="text-zinc-600 uppercase tracking-widest font-black text-[9px]">Years of Excellence</p>
           </div>
        </motion.div>
      </section>

      {/* Mission Vision */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {missionValues.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5, borderColor: '#3b82f6' }}
            className="brutalist-card group"
          >
            <div className="flex justify-between items-start mb-10">
              <div className="p-4 bg-zinc-800 rounded-xl text-white group-hover:bg-blue-500 transition-colors">
                <item.icon size={28} />
              </div>
              <span className="text-[10px] font-mono text-zinc-700 uppercase tracking-widest">VALUE {i + 1}</span>
            </div>
            <h3 className="text-3xl font-black uppercase tracking-tight mb-4">{item.title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed font-medium uppercase tracking-wider">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Core Excellence */}
      <section className="bg-zinc-900/40 border border-zinc-800 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-full opacity-[0.03] text-white flex items-center justify-center -rotate-12">
            <Globe size={400} />
        </div>
        
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
           <div className="space-y-12">
              <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9]">GLOBAL <span className="text-outline">EXPERTISE</span></h2>
              <div className="space-y-8">
                 {[
                   { t: '500+ Projects', d: 'Successfully delivered across web, mobile, and game dev platforms.', i: Award },
                   { t: '100% Satisfaction', d: 'Our primary metric is the success and happiness of our clients.', i: Heart }
                 ].map((stat, i) => (
                   <div key={i} className="flex gap-6">
                      <div className="w-14 h-14 rounded-xl bg-zinc-800 flex items-center justify-center text-blue-500 shrink-0">
                         <stat.i size={28} />
                      </div>
                      <div className="space-y-1">
                         <h4 className="text-2xl font-black uppercase tracking-tight">{stat.t}</h4>
                         <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider">{stat.d}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-8 lg:pt-14 relative">
              <div className="absolute -top-10 -left-10 text-[180px] font-black text-white/5 font-mono select-none pointer-events-none">"</div>
              <p className="text-2xl text-zinc-400 leading-relaxed font-medium relative z-10">
                PAB Tech isn't just about code; it's about building legacies. We take pride in our ability to understand the deeper purpose of every project and deliver beyond expectations.
              </p>
              <div className="flex items-center gap-6 pt-6">
                 <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" className="w-20 h-20 rounded-2xl border-4 border-zinc-800 grayscale hover:grayscale-0 transition-all" alt="Founder" referrerPolicy="no-referrer" />
                 <div>
                    <p className="font-black text-2xl uppercase tracking-tighter">Bigyan Rijal</p>
                    <p className="text-blue-500 font-mono text-[10px] uppercase font-black tracking-[0.3em]">CEO & Founder</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="max-w-7xl mx-auto px-6 text-center space-y-10 py-10">
        <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter">JOIN THE <span className="text-outline">SYSTEM</span></h2>
        <p className="text-zinc-500 max-w-2xl mx-auto font-medium uppercase tracking-wider text-sm">
          We are always looking for talented individuals who share our passion for technology and design.
        </p>
        <Link to="/careers">
          <Button size="lg" className="rounded-full px-12 h-16 bg-white text-black hover:bg-blue-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest border-none">View Open Positions</Button>
        </Link>
      </section>
    </div>
  );
}
