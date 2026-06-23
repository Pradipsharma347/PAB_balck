import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, User, AtSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        submittedAt: serverTimestamp()
      });
      toast.success('Your message has been sent. We will get back to you soon!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">
      {/* Header */}
      <section className="text-center space-y-4 pt-10">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold"
        >
          // CHANNEL INITIALIZATION
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl lg:text-[100px] font-black uppercase tracking-tighter leading-none"
        >
          GET IN <span className="text-outline">TOUCH</span>
        </motion.h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium pt-4">
          Initiate a connection with our engineering and design units. We specialize in transforming complex requirements into high-performance digital systems.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div className="space-y-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter">RESOURCE <span className="text-outline">MAP</span></h2>
            <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider leading-relaxed">
              Reach out to us through any of these authenticated channels. Our latency is typically below 24 hours.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: Mail, label: 'EMAIL_ID', value: 'INFO@PABTECH.COM' },
              { icon: Phone, label: 'UPLINK_VOICE', value: '+977 123456789' },
              { icon: MapPin, label: 'GEO_LOCATION', value: 'KATHMANDU, NEPAL' },
            ].map((item, i) => (
              <div key={i} className="brutalist-card flex items-start gap-6 group hover:translate-x-2 transition-all">
                <div className="w-14 h-14 rounded-xl bg-zinc-800 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors shrink-0">
                  <item.icon size={28} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">{item.label}</h4>
                  <p className="text-xl font-black mt-1 uppercase tracking-tight">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden h-80 grayscale opacity-60 hover:grayscale-0 transition-all duration-700 shadow-2xl border-4 border-zinc-900">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113032.290076246!2d85.25608889151594!3d27.7086812803975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2044600%2C%20Nepal!5e0!3m2!1sen!2sus!4v1714938362345!5m2!1sen!2sus" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-10 lg:p-14 rounded-3xl bg-zinc-900/40 border border-zinc-800 relative group"
        >
          <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/10 transition-all" />

          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 ml-1">YOUR_NAME</Label>
                <div className="relative">
                  <Input
                    id="name"
                    placeholder="ENTER FULL NAME"
                    className="bg-zinc-950 border-zinc-800 h-14 rounded-xl px-6 text-xs font-mono uppercase tracking-widest placeholder:text-zinc-800 focus:border-blue-500 transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 ml-1">WORK_EMAIL</Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder="EMAIL@ORGANIZATION.COM"
                    className="bg-zinc-950 border-zinc-800 h-14 rounded-xl px-6 text-xs font-mono uppercase tracking-widest placeholder:text-zinc-800 focus:border-blue-500 transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="message" className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 ml-1">TRANSMISSION_DATA</Label>
                <Textarea
                  id="message"
                  placeholder="DESCRIBE_YOUR_REQUIREMENTS"
                  className="min-h-[160px] bg-zinc-950 border-zinc-800 rounded-xl p-6 text-xs font-mono uppercase tracking-widest placeholder:text-zinc-800 focus:border-blue-500 transition-all resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
            </div>

            <Button 
               type="submit" 
               size="lg" 
               className="w-full h-16 rounded-full bg-white text-black hover:bg-blue-500 hover:text-white transition-all text-sm font-black uppercase tracking-widest border-none mt-4 shadow-2xl"
               disabled={loading}
            >
              {loading ? 'Transmitting...' : 'Initiate Contact'}
              {!loading && <Send size={20} className="ml-2" />}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
