import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Laptop, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const location = useLocation();
  const { user, profile, isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4',
        scrolled ? 'py-2' : 'py-4'
      )}
    >
      <div className={cn(
        'max-w-7xl mx-auto rounded-2xl transition-all duration-300',
        scrolled ? 'glass shadow-lg px-6 py-3' : 'px-4 py-2'
      )}>
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-sm font-black text-black text-xl group-hover:bg-blue-500 group-hover:text-white transition-colors">
              P
            </div>
            <span className="font-display font-black text-xl tracking-tighter uppercase hidden sm:block">
              PAB <span className="text-white">Tech</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.15em] transition-all hover:text-white',
                  location.pathname === link.path 
                    ? 'text-white border-b border-white pb-1' 
                    : 'text-zinc-500'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block h-4 w-[1px] bg-zinc-800"></div>
            
            {isAdmin && (
              <Link to="/admin">
                <Button variant="outline" size="sm" className="hidden sm:flex gap-2 rounded-full border-zinc-800 text-[10px] uppercase font-bold tracking-widest">
                  Admin <ChevronRight size={14} />
                </Button>
              </Link>
            )}

            {!user ? (
               <Link to="/login">
                <Button size="sm" className="rounded-full px-6 bg-white text-black hover:bg-blue-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest h-10">Login</Button>
              </Link>
            ) : (
              <Link to="/profile">
                <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-white border border-zinc-700">
                  {profile?.displayName?.[0] || user.email?.[0] || 'U'}
                </div>
              </Link>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-2"
          >
            <div className="glass rounded-2xl p-4 shadow-xl flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-xl text-base font-medium transition-colors',
                    location.pathname === link.path 
                      ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20' 
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
