import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-24 pb-0 px-12 border-t border-zinc-800 overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 pb-16">
        <div className="space-y-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-sm font-black text-black text-xl">
              P
            </div>
            <span className="font-display font-black text-xl tracking-tighter uppercase">
              PAB Tech
            </span>
          </Link>
          <p className="text-zinc-500 leading-relaxed font-medium">
            Innovating Your Digital Future. We build high-performance digital systems designed for maximum scalability.
          </p>
          <div className="flex gap-3">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-8">Navigation</h4>
          <ul className="space-y-4">
            {['Home', 'Services', 'Portfolio', 'Pricing', 'Blog', 'Careers', 'Contact'].map((item) => (
              <li key={item}>
                <Link
                  to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                  className="text-white hover:text-blue-500 font-black uppercase tracking-tighter transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
           <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-8">Contact Info</h4>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <MapPin className="text-blue-500 shrink-0" size={18} />
              <span className="text-zinc-400 font-mono text-xs uppercase tracking-wider">Kathmandu, Nepal</span>
            </li>
            <li className="flex gap-4">
              <Mail className="text-blue-500 shrink-0" size={18} />
              <span className="text-zinc-400 font-mono text-xs uppercase tracking-wider">info@pabtech.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-8">Newsletter</h4>
          <p className="text-zinc-500 mb-8 text-sm font-medium">
            Join our mailing list to receive the latest updates on digital innovation.
          </p>
          <div className="flex gap-2">
            <Input
              type="email"
              placeholder="YOUR.EMAIL@WORK.COM"
              className="bg-zinc-900 border-zinc-800 h-12 rounded-full px-6 text-xs font-mono uppercase tracking-widest placeholder:text-zinc-700"
            />
            <Button size="icon" className="shrink-0 rounded-full bg-white text-black hover:bg-blue-500 hover:text-white h-12 w-12">
              <Send size={18} />
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="h-16 border-t border-zinc-800 px-0 flex items-center justify-between bg-[#050505]">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[9px] uppercase font-black tracking-[0.2em] text-zinc-600">Server: Production Ready</span>
          </div>
          <div className="hidden sm:flex items-center space-x-4 opacity-20 group">
             <span className="text-[8px] font-black tracking-tighter">LARAVEL 11</span>
             <span className="text-[8px] font-black tracking-tighter">MYSQL 8.4</span>
             <span className="text-[8px] font-black tracking-tighter">TAILWIND 4.0</span>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <span className="text-[9px] text-zinc-700 font-mono uppercase tracking-[0.1em]">27.7172° N, 85.3240° E</span>
          <span className="text-[9px] text-zinc-700 font-mono uppercase tracking-[0.1em]">&copy; 2026 PAB Tech</span>
        </div>
      </div>
    </footer>
  );
}
