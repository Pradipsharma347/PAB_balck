import { motion } from 'motion/react';
import { 
  Globe, Palette, Smartphone, Gamepad2, GraduationCap, 
  Search, CheckCircle2, ArrowRight, Layers, Settings, Zap 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const allServices = [
  {
    title: 'WordPress Development',
    description: 'Highly customizable and user-friendly WordPress websites for blogs, portfolios, and businesses.',
    icon: Globe,
    startingPrice: '$199',
    benefits: ['Responsive Design', 'SEO Optimized', 'One Year Support'],
    process: ['Planning', 'Design', 'Development', 'Deployment'],
    color: 'bg-blue-600'
  },
  {
    title: 'Graphic Design',
    description: 'Creative visual solutions including brand identity, logo design, and social media marketing materials.',
    icon: Palette,
    startingPrice: '$49',
    benefits: ['Unique Concepts', 'Unlimited Revisions', 'High-Res Files'],
    process: ['Briefing', 'Sketching', 'Review', 'Final Delivery'],
    color: 'bg-purple-600'
  },
  {
    title: 'Custom Web Dev',
    description: 'MERN stack or Laravel solutions tailored for complex enterprise requirements.',
    icon: Layers,
    startingPrice: '$499',
    benefits: ['Custom Features', 'Scalable Architecture', 'High Security'],
    process: ['Analysis', 'Backend Dev', 'Frontend Dev', 'Testing'],
    color: 'bg-indigo-600'
  },
  {
    title: 'Mobile App Dev',
    description: 'Transforming ideas into high-performance Android & iOS applications.',
    icon: Smartphone,
    startingPrice: '$999',
    benefits: ['Cross-Platform', 'Fluid UI/UX', 'App Store Launch'],
    process: ['Wireframing', 'UI Design', 'Development', 'QA'],
    color: 'bg-green-600'
  },
  {
    title: 'Game Development',
    description: 'Creating 2D/3D games for mobile, PC, and Web using Unity and Unreal Engine.',
    icon: Gamepad2,
    startingPrice: '$799',
    benefits: ['Immersive Physics', 'Custom Assets', 'Multi-Platform'],
    process: ['GDD/Story', 'Level Design', 'Engine Logic', 'Polish'],
    color: 'bg-red-600'
  },
  {
    title: 'Academic Support',
    description: 'Guidance and support for IT assignments, coding projects, and thesis implementation.',
    icon: GraduationCap,
    startingPrice: '$29',
    benefits: ['Expert Guidance', 'Plagiarism Free', 'Code Explanation'],
    process: ['Requirement', 'Research', 'Solution', 'Revision'],
    color: 'bg-amber-600'
  }
];

export default function Services() {
  return (
    <div className="space-y-32 mb-20 px-6">
      {/* Header */}
      <section className="max-w-4xl mx-auto text-center space-y-4 pt-20">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold"
        >
          // OUR FULL SERVICE SUITE
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl lg:text-[100px] font-black uppercase tracking-tighter leading-none"
        >
          EXPERT <span className="text-outline">SERVICES</span>
        </motion.h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium pt-4">
          We combine architectural engineering with extreme technical proficiency to deliver digital systems that dominate their markets.
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allServices.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="brutalist-card group h-full flex flex-col"
          >
            <div className="relative space-y-8 flex-1">
              <div className="flex justify-between items-start">
                <div className="p-4 bg-zinc-800 rounded-xl text-white group-hover:bg-blue-500 transition-colors">
                  <service.icon size={32} />
                </div>
                <span className="text-xs font-mono text-zinc-700">SERVICE {i + 1}</span>
              </div>

              <div className="space-y-4">
                <h3 className="text-3xl font-black uppercase tracking-tight">{service.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed overflow-hidden">
                  {service.description}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-zinc-800">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Core Invariants</p>
                <ul className="space-y-3">
                  {service.benefits.map((benefit, j) => (
                    <li key={j} className="flex gap-3 text-zinc-400 text-xs font-bold uppercase tracking-wider">
                      <CheckCircle2 size={14} className="text-blue-500 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-8">
                <div>
                  <p className="text-[9px] font-black text-zinc-700 uppercase tracking-widest">Base Rate</p>
                  <p className="text-2xl font-black text-white font-mono">{service.startingPrice}</p>
                </div>
                <Link to="/contact">
                  <Button className="rounded-full bg-white text-black hover:bg-blue-500 hover:text-white px-8 h-12 text-xs font-black uppercase tracking-widest transition-all">
                    Initiate
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Process Section */}
      <section className="max-w-7xl mx-auto py-24 px-12 rounded-3xl bg-zinc-900/40 border border-zinc-800 relative overflow-hidden">
        <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
        
        <div className="relative space-y-20">
          <div className="space-y-4">
            <span className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.3em] font-black">// STAGE ARCHITECTURE</span>
            <h2 className="text-5xl font-black uppercase tracking-tighter">OUR <span className="text-outline">WORKFLOW</span></h2>
            <p className="text-zinc-500 text-sm max-w-md font-medium uppercase tracking-wider">Streamlined execution from logic modeling to global deployment.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { step: '01', title: 'Strategy', desc: 'Requirements analysis and system modeling.' },
              { step: '02', title: 'Design', desc: 'Atomic design systems and functional prototypes.' },
              { step: '03', title: 'Develop', desc: 'Clean architecture implementation & CI/CD.' },
              { step: '04', title: 'Deliver', desc: 'Quantifiable testing and global launch.' },
            ].map((p, i) => (
              <div key={i} className="space-y-6 relative">
                 <div className="absolute -top-10 -left-4 text-7xl font-black text-white/5 font-mono select-none pointer-events-none">{p.step}</div>
                <h4 className="text-xl font-black uppercase tracking-tight text-white mb-2">{p.title}</h4>
                <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
