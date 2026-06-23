import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Code, Layout, Smartphone, Gamepad2, Palette, Filter, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const categories = ['All', 'Web', 'Design', 'Mobile', 'Gaming'];

const initialProjects = [
  {
    title: 'E-Commerce Fusion',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000',
    tech: ['React', 'Node.js', 'Firebase'],
    desc: 'Full-featured online store with real-time inventory and Stripe integration.'
  },
  {
    title: 'Cyberpunk Odyssey',
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000',
    tech: ['Unity', 'C#', 'Blender'],
    desc: 'Sci-fi action RPG featuring procedural generation and high-end shaders.'
  },
  {
    title: 'Lumina Brand Redesign',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=1000',
    tech: ['Figma', 'Illustrator'],
    desc: 'Complete visual identity overhaul for a global sustainable energy firm.'
  },
  {
    title: 'HealthHub Mobile',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1000',
    tech: ['Flutter', 'Dart', 'Firebase'],
    desc: 'Telemedicine application connecting patients with specialists instantly.'
  },
  {
    title: 'Nexus VPN Portal',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000',
    tech: ['Next.js', 'Tailwind', 'Go'],
    desc: 'Secure enterprise portal for managing virtual private network assets.'
  },
  {
    title: 'Vector Icon System',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000',
    tech: ['Affinity Designer', 'SVG'],
    desc: 'Modular 200+ icon set designed for professional technical applications.'
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = initialProjects.filter(p => 
    filter === 'All' || p.category === filter
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
      {/* Header */}
      <section className="text-center space-y-4 pt-10">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold"
        >
          // VALIDATED SYSTEM OUTPUTS
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl lg:text-[100px] font-black uppercase tracking-tighter leading-none"
        >
          FEATURED <span className="text-outline">WORK</span>
        </motion.h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium pt-4">
          A catalog of high-performance digital systems, immersive experiences, and architectural visual identities delivered across global markets.
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={filter === cat ? 'default' : 'outline'}
            onClick={() => setFilter(cat)}
            className={cn(
              'rounded-full px-8 h-12 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-zinc-800',
              filter === cat ? 'bg-white text-black shadow-none border-none' : 'text-zinc-500 hover:text-white hover:border-zinc-500'
            )}
          >
            {cat}
          </Button>
        ))}
      </section>

      {/* Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, i) => (
            <motion.div
              layout
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="brutalist-card group flex flex-col h-full bg-zinc-900/40"
            >
              <div className="relative h-64 overflow-hidden rounded-xl border border-zinc-900">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 sm:scale-105 group-hover:scale-100" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="px-3 py-1 rounded-sm bg-black/80 text-white border border-zinc-800 backdrop-blur-md text-[9px] font-black uppercase tracking-widest">
                    {project.category}
                  </Badge>
                </div>
              </div>

              <div className="py-8 flex flex-col flex-grow space-y-6">
                <div>
                  <h3 className="text-2xl font-black group-hover:text-blue-500 transition-colors uppercase tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-zinc-500 mt-4 leading-relaxed text-xs font-medium uppercase tracking-wider">
                    {project.desc}
                  </p>
                </div>

                <div className="mt-auto space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[9px] font-mono font-bold px-2 py-1 rounded bg-zinc-800/50 text-zinc-600 uppercase tracking-tighter">
                        #{t.replace(/\s+/g, '')}
                      </span>
                    ))}
                  </div>

                  <Button className="w-full h-12 rounded-full border-none bg-white text-black hover:bg-blue-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest gap-2">
                    Initiate Case Study <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-20 px-6 border border-zinc-800 rounded-3xl bg-zinc-900/20">
          <p className="text-zinc-600 font-mono text-xs uppercase tracking-widest">ERROR: NO_PROJECTS_FOUND_IN_SPECIFIED_CATEGORY</p>
        </div>
      )}

      {/* CTA */}
      <section className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-16 text-center text-white space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px]" />
        <div className="space-y-4">
          <span className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.3em] font-black">// LOGIC COUPLING</span>
          <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter max-w-2xl mx-auto leading-none">
            HAVE AN IDEA FOR A <span className="text-outline">SYSTEM</span>?
          </h2>
        </div>
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider max-w-lg mx-auto">
          Scale your operation with custom-engineered digital solutions.
        </p>
        <Link to="/contact">
          <Button size="lg" className="rounded-full px-12 h-16 text-sm font-black uppercase tracking-widest bg-white text-black hover:bg-blue-500 hover:text-white border-none mt-8">
            Start Collaboration
          </Button>
        </Link>
      </section>
    </div>
  );
}
