import { motion } from 'motion/react';
import { ArrowRight, Code, Palette, Globe, Smartphone, Gamepad2, GraduationCap, Users, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Projects Completed', value: '50+' },
  { label: 'Happy Clients', value: '30+' },
  { label: 'Team Members', value: '15+' },
  { label: 'Years Experience', value: '5+' },
];

const featuredServices = [
  {
    title: 'Web Development',
    description: 'Custom frontend and backend solutions tailored to your business needs.',
    icon: Globe,
    color: 'bg-blue-500'
  },
  {
    title: 'Graphic Design',
    description: 'Creative branding, logos, and social media designs that stand out.',
    icon: Palette,
    color: 'bg-purple-500'
  },
  {
    title: 'App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android.',
    icon: Smartphone,
    color: 'bg-green-500'
  },
  {
    title: 'Game Development',
    description: 'Immersive and engaging game experiences for multiple platforms.',
    icon: Gamepad2,
    color: 'bg-red-500'
  }
];

export default function Home() {
  return (
    <div className="space-y-32 mb-20">
      {/* Hero Section */}
      <section className="relative px-6 pt-10 sm:pt-20 overflow-hidden">
        {/* Decorative Background Element */}
        <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-blue-500 font-mono text-xs mb-4 uppercase tracking-[0.4em] font-bold">
              // INNOVATING YOUR DIGITAL FUTURE
            </p>
            <h1 className="text-7xl lg:text-[110px] leading-[0.85] font-black uppercase tracking-tighter">
              WE BUILD<br/>
              <span className="text-outline">SCALABLE</span><br/>
              SYSTEMS
            </h1>
            <div className="pt-8 max-w-md">
              <p className="text-lg text-zinc-400 leading-relaxed font-medium">
                PAB Tech delivers high-performance digital solutions. From custom Laravel backends to immersive game development.
              </p>
              <div className="flex flex-wrap gap-6 mt-10">
                <Link to="/contact">
                  <Button size="lg" className="rounded-full px-10 h-14 text-sm font-bold uppercase tracking-widest bg-white text-black hover:bg-blue-500 hover:text-white border-none">
                    Get Started
                  </Button>
                </Link>
                <div className="flex items-center gap-6">
                  <div className="flex flex-col">
                    <span className="text-3xl font-black">50+</span>
                    <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Projects</span>
                  </div>
                  <div className="w-[1px] h-10 bg-zinc-800"></div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-black">99.9%</span>
                    <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Uptime</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-zinc-900">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072"
                alt="Tech Workspace"
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Context */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <span className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.3em] font-bold">// OUR CAPABILITIES</span>
              <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter">OUR <span className="text-outline">SERVICES</span></h2>
            </div>
            <p className="text-zinc-500 max-w-sm text-sm font-medium uppercase tracking-wider leading-relaxed">
              Production-ready architectures designed for maximum scalability and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredServices.map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, borderColor: '#3b82f6' }}
                className="brutalist-card group"
              >
                <div className="flex justify-between items-start mb-10">
                  <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <service.icon size={28} />
                  </div>
                  <span className="text-xs font-mono text-zinc-700">0{i + 1}</span>
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{service.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="pt-4 border-t border-zinc-800">
                  <Link to="/services" className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-blue-500 flex items-center gap-2">
                    Learn More <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="text-center">
        <Link to="/services">
          <Button variant="link" className="text-blue-500 font-black text-xs uppercase tracking-widest group">
            View all services <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Button>
        </Link>
      </div>

      {/* Why Choose Us */}
      <section className="px-6 py-32 border-y border-zinc-900 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold">// SYSTEM_ADVANTAGES</div>
            <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-none">WHY <span className="text-outline">SELECT</span> PAB TECH?</h2>
            
            <div className="space-y-8 pt-4">
              {[
                { title: 'Quality Assurance', desc: 'We never compromise on the quality of our deliverables, ensuring top-notch results.', icon: Shield },
                { title: 'Client Centric', desc: 'Our solutions are tailored specifically to your unique goals and requirements.', icon: Users },
                { title: 'Modern Stack', desc: 'We use the latest technologies to ensure your project is future-proof and performant.', icon: Code },
              ].map((item, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className="w-16 h-16 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all shrink-0">
                    <item.icon size={28} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black uppercase tracking-tight">{item.title}</h4>
                    <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 relative">
             <div className="absolute inset-0 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
             <div className="space-y-6 relative z-10 transition-all duration-700 hover:-translate-y-2">
               <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" alt="Team" className="rounded-2xl shadow-2xl h-64 w-full object-cover grayscale hover:grayscale-0 transition-all border-4 border-zinc-900" referrerPolicy="no-referrer" />
               <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" alt="Work" className="rounded-2xl shadow-2xl h-80 w-full object-cover grayscale hover:grayscale-0 transition-all border-4 border-zinc-900" referrerPolicy="no-referrer" />
             </div>
             <div className="space-y-6 pt-12 relative z-10 transition-all duration-700 hover:translate-y-2">
               <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1000" alt="Office" className="rounded-2xl shadow-2xl h-80 w-full object-cover grayscale hover:grayscale-0 transition-all border-4 border-zinc-900" referrerPolicy="no-referrer" />
               <img src="https://images.unsplash.com/photo-1454165833767-02a433f4435b?auto=format&fit=crop&q=80&w=1000" alt="Meeting" className="rounded-2xl shadow-2xl h-64 w-full object-cover grayscale hover:grayscale-0 transition-all border-4 border-zinc-900" referrerPolicy="no-referrer" />
             </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Highlight */}
      <section className="px-6 py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4">
              <div className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold">// CASE_STUDY_SELECTS</div>
              <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-none">FEATURED <span className="text-outline">SYSTEMS</span></h2>
            </div>
            <Link to="/portfolio" className="group">
              <Button className="rounded-full bg-white text-black hover:bg-blue-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest px-10 h-14 border-none">
                VIEW_ALL_WORK
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                title: 'E-Commerce Platform',
                category: 'Web Development',
                image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=1000'
              },
              {
                title: 'Modern Brand Identity',
                category: 'Graphic Design',
                image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&q=80&w=1000'
              }
            ].map((project, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-2xl border-4 border-zinc-900 h-[500px]"
              >
                <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-12 flex flex-col justify-end">
                  <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.3em] font-mono mb-4">[{project.category.toUpperCase()}]</span>
                  <h3 className="text-4xl lg:text-5xl font-black text-white mb-8 uppercase tracking-tighter leading-none">{project.title}</h3>
                  <Button className="w-full h-14 rounded-full bg-white text-black hover:bg-blue-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-[0.3em] border-none">
                    EXPLORE_PROJECT_DETAILS
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-6 pb-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto rounded-[3rem] overflow-hidden relative border-4 border-zinc-900">
          <div className="absolute inset-0 bg-blue-600" />
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
          
          <div className="relative px-8 py-32 text-center space-y-12 max-w-4xl mx-auto">
            <h2 className="text-6xl lg:text-[90px] font-black text-white leading-[0.85] uppercase tracking-tighter">
              READY TO START <span className="text-zinc-900">YOUR NEXT</span> BIG SYSTEM?
            </h2>
            <p className="text-white/80 text-lg uppercase tracking-wider font-medium max-w-2xl mx-auto">
              Initiate a partnership with our cross-disciplinary engineering units. We transform complex visions into architectural reality.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              <Link to="/contact">
                <Button size="lg" style={{ backgroundColor: '#ffffff' }} className="rounded-full px-12 h-16 text-black hover:bg-zinc-900 hover:text-white transition-all text-xs font-black uppercase tracking-widest border-none lg:h-20 lg:px-16 lg:text-sm">
                  INITIALIZE_CONTACT
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" className="rounded-full px-12 h-16 bg-zinc-900 text-white hover:bg-white hover:text-black transition-all text-xs font-black uppercase tracking-widest border-none lg:h-20 lg:px-16 lg:text-sm">
                  VIEW_PRICING_MODELS
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
