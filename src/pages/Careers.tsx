import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, ArrowRight, Star, Heart, Zap, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const openings = [
  {
    title: 'Senior Full Stack Developer',
    department: 'Engineering',
    location: 'Remote / Kathmandu',
    type: 'Full-time',
    salary: '$1,200 - $1,800',
    tags: ['React', 'Node.js', 'PostgreSQL']
  },
  {
    title: 'Product Designer (UI/UX)',
    department: 'Creative',
    location: 'Kathmandu',
    type: 'Full-time',
    salary: '$800 - $1,200',
    tags: ['Figma', 'Prototyping', 'User Research']
  },
  {
    title: 'Unity Game Developer',
    department: 'Gaming',
    location: 'Hybrid',
    type: 'Full-time',
    salary: '$1,000 - $1,500',
    tags: ['Unity 3D', 'C#', 'Mobile Gaming']
  },
  {
    title: 'Content Strategist',
    department: 'Marketing',
    location: 'Remote',
    type: 'Contract',
    salary: '$500 - $800',
    tags: ['SEO', 'Copywriting', 'Social Media']
  }
];

export default function Careers() {
  return (
    <div className="space-y-32 mb-20 px-6">
      {/* Hero */}
      <section className="max-w-4xl mx-auto text-center space-y-4 pt-20">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold"
        >
          // HUMAN CAPITAL ACQUISITION
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl lg:text-[100px] font-black uppercase tracking-tighter leading-none"
        >
          BUILD THE <span className="text-outline">FUTURE</span>
        </motion.h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium pt-4">
          At PAB Tech, we foster a culture of technical rigor, creative freedom, and global impact. Join our system to redefine digital excellence.
        </p>
      </section>

      {/* Perks */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { i: Globe, t: 'Remote First', d: 'Work from anywhere in the world with flexible hours.' },
          { i: Zap, t: 'Growth Budget', d: 'Monthly stipend for courses, books, and conferences.' },
          { i: Heart, t: 'Health & Wellness', d: 'Comprehensive health insurance and gym memberships.' },
          { i: Star, t: 'Equity Options', d: 'Become a part owner of our growing digital empire.' }
        ].map((perk, i) => (
           <div key={i} className="brutalist-card group">
              <div className="w-14 h-14 rounded-xl bg-zinc-800 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors mb-6">
                <perk.i size={28} />
              </div>
              <h4 className="text-xl font-black uppercase tracking-tight mb-2">{perk.t}</h4>
              <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider">{perk.d}</p>
           </div>
        ))}
      </section>

      {/* Job Openings */}
      <section className="max-w-4xl mx-auto space-y-12">
        <div className="flex items-end justify-between border-b border-zinc-900 pb-8">
           <h2 className="text-5xl font-black uppercase tracking-tighter">OPEN <span className="text-outline">SLOTS</span></h2>
           <span className="text-[10px] font-mono text-zinc-600 font-bold uppercase tracking-widest">{openings.length}_AVAILABLE_POSITIONS</span>
        </div>

        <div className="space-y-4">
          {openings.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="brutalist-card group hover:translate-x-2 transition-all p-10"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                <div className="space-y-6">
                  <div className="flex gap-3">
                    <Badge className="bg-zinc-800 text-blue-500 border-none px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-sm">{job.department}</Badge>
                    <Badge className="bg-zinc-900 text-zinc-500 border border-zinc-800 px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-sm">{job.type}</Badge>
                  </div>
                  <h3 className="text-3xl font-black group-hover:text-blue-500 transition-colors uppercase tracking-tight leading-none">{job.title}</h3>
                  <div className="flex flex-wrap gap-8 text-[10px] text-zinc-600 font-black uppercase tracking-widest font-mono">
                    <span className="flex items-center gap-2">[{job.location}]</span>
                    <span className="flex items-center gap-2">[{job.salary}]</span>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="hidden lg:flex gap-2">
                    {job.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-black px-3 py-1.5 bg-zinc-900 text-zinc-700 rounded-sm uppercase tracking-widest">#{tag.replace(/\s+/g, '')}</span>
                    ))}
                  </div>
                  <Button className="rounded-full h-14 px-10 bg-white text-black hover:bg-blue-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest border-none">
                    Apply Now <ArrowRight size={18} className="ml-2" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* No Fit CTA */}
      <section className="max-w-4xl mx-auto p-16 rounded-[2rem] bg-zinc-900/40 border border-zinc-800 text-center space-y-8 relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/10 transition-all" />
         <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center text-blue-500 mx-auto">
           <Briefcase size={32} />
         </div>
         <h3 className="text-4xl font-black uppercase tracking-tighter">NULL <span className="text-outline">RESULT?</span></h3>
         <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider leading-relaxed max-w-xl mx-auto">
           We are always looking for exceptional engineers and designers. If your profile is unique, initiate a general transmission.
         </p>
         <Button className="rounded-full h-16 px-12 bg-zinc-800 text-white hover:bg-blue-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest border-none">
            General Application
         </Button>
      </section>
    </div>
  );
}
