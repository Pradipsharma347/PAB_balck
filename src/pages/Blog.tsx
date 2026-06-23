import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Clock, ChevronRight, Search, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

const blogPosts = [
  {
    title: 'The Future of Web Development in 2026',
    excerpt: 'Exploring the shift towards edge computing, AI-driven development and the decline of traditional monoliths.',
    date: 'May 10, 2026',
    author: 'Bigyan Rijal',
    readTime: '8 min',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000'
  },
  {
    title: 'Designing for Accessibility: A Practical Guide',
    excerpt: 'How to create inclusive digital products that everyone can use, regardless of their ability or situation.',
    date: 'April 28, 2026',
    author: 'PAB Team',
    readTime: '12 min',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1000'
  },
  {
    title: 'Scaling Mobile Apps to Millions of Users',
    excerpt: 'Behind the scenes at PAB Tech: How we handled a sudden traffic spike for our latest mobile gaming client.',
    date: 'April 15, 2026',
    author: 'Engineering',
    readTime: '15 min',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1512428559083-a40ea12d19f2?auto=format&fit=crop&q=80&w=1000'
  }
];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
      {/* Header */}
      <section className="text-center space-y-4 pt-10">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold"
        >
          // DATA STREAM & INSIGHTS
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl lg:text-[100px] font-black uppercase tracking-tighter leading-none"
        >
          TECH <span className="text-outline">INSIGHTS</span>
        </motion.h1>
         <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium pt-4">
          Deep dives into modern development architectures, design logic, and global technical shifts.
        </p>
        
        <div className="max-w-md mx-auto relative group pt-8">
          <Input 
            placeholder="SEARCH_DATA_LOGS..." 
            className="h-14 rounded-full bg-zinc-900 border-zinc-800 px-8 text-xs font-mono uppercase tracking-widest placeholder:text-zinc-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Blog Post List */}
        <div className="lg:col-span-2 space-y-24">
          {blogPosts.map((post, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group space-y-8"
            >
              <div className="relative h-[450px] rounded-3xl overflow-hidden border-4 border-zinc-900 shadow-2xl">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 sm:scale-105 group-hover:scale-100" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                   <Badge className="bg-black/90 text-white px-4 py-2 rounded-sm border border-zinc-800 backdrop-blur-md font-black uppercase tracking-widest text-[9px]">
                     {post.category}
                   </Badge>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-6 text-[9px] text-zinc-600 font-black uppercase tracking-[0.2em] font-mono">
                   <span className="flex items-center gap-2">[{post.date}]</span>
                   <span className="flex items-center gap-2">[{post.readTime} ESTIMATED_READ]</span>
                </div>
                
                <h2 className="text-4xl lg:text-5xl font-black group-hover:text-blue-500 transition-colors cursor-pointer uppercase tracking-tighter leading-none">
                  {post.title}
                </h2>
                
                <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider leading-relaxed max-w-2xl">
                  {post.excerpt}
                </p>
                
                <Button variant="link" className="p-0 text-white hover:text-blue-500 font-black text-xs uppercase tracking-widest transition-all gap-2 underline decoration-zinc-800 underline-offset-8 decoration-2">
                   READ_FULL_LOG <ChevronRight size={16} />
                </Button>
              </div>
            </motion.article>
          ))}
          
          <div className="pt-10 flex border-t border-zinc-900">
             <Button className="rounded-full px-10 h-14 bg-white text-black hover:bg-blue-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest border-none">LOAD_MORE_DATA</Button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-12">
           <div className="brutalist-card bg-zinc-900/40 space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 border-b border-zinc-800 pb-4">TAG_RESOURCES</h4>
              <div className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'UI Design', 'Game Dev', 'AI', 'Cloud'].map(tag => (
                   <Badge key={tag} className="px-3 py-1.5 rounded-sm bg-zinc-800 text-[9px] font-black uppercase tracking-widest text-zinc-500 hover:bg-blue-500 hover:text-white transition-all cursor-pointer border-none shadow-none">
                     #{tag.toUpperCase().replace(/\s+/g, '')}
                   </Badge>
                ))}
              </div>
           </div>

           <div className="brutalist-card bg-zinc-900/40 space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 border-b border-zinc-800 pb-4">PRIMARY_AUTHORS</h4>
              <div className="space-y-6">
                 {[
                   { name: 'Bigyan Rijal', role: 'CEO', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
                   { name: 'Sagar Thapa', role: 'CTO', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200' },
                   { name: 'Anis Gurung', role: 'Designer', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=200' },
                 ].map(author => (
                   <div key={author.name} className="flex items-center gap-4 group cursor-pointer">
                      <img src={author.avatar} alt={author.name} className="w-12 h-12 rounded-xl grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all border-2 border-zinc-800" referrerPolicy="no-referrer" />
                      <div>
                        <p className="text-xs font-black uppercase tracking-tighter text-white group-hover:text-blue-500 transition-colors">{author.name}</p>
                        <p className="text-[9px] text-zinc-600 uppercase tracking-widest font-mono font-bold">{author.role}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-10 text-white space-y-8 relative overflow-hidden group">
              <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-all" />
              <h4 className="text-xl font-black uppercase tracking-tight">STAY_CONNECTED</h4>
              <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider leading-relaxed">
                Join our list of 1,500+ professionals for weekly technical briefings.
              </p>
              <div className="space-y-3">
                <Input placeholder="USER@EMAIL.COM" className="bg-zinc-900 border-zinc-800 text-xs font-mono uppercase tracking-widest placeholder:text-zinc-800 h-12 rounded-xl" />
                <Button className="w-full h-12 rounded-full bg-white text-black hover:bg-blue-500 hover:text-white transition-all text-[9px] font-black uppercase tracking-[0.2em] border-none">SUBSCRIBE</Button>
              </div>
           </div>
        </aside>
      </div>
    </div>
  );
}
