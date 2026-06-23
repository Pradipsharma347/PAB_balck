import { motion } from 'motion/react';
import { Check, Zap, Rocket, Building, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// I need to add Accordion component from shadcn
const plans = [
  {
    name: 'Starter',
    price: '$299',
    desc: 'Perfect for small blogs and personal portfolios.',
    icon: Zap,
    features: [
      'Up to 5 Pages',
      'Basic SEO Setup',
      'Contact Form',
      'Mobile Responsive',
      '1 Month Free Support'
    ],
    recommended: false,
  },
  {
    name: 'Professional',
    price: '$799',
    desc: 'Ideal for small businesses and growing startups.',
    icon: Rocket,
    features: [
      'Up to 15 Pages',
      'Advanced SEO',
      'E-commerce Features',
      'Custom Animations',
      '6 Months Support',
      'Priority Email help'
    ],
    recommended: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'Bespoke solutions for large scale organizations.',
    icon: Building,
    features: [
      'Unlimited Pages',
      'Full API Support',
      'Marketplace Integration',
      '24/7 Dedicated Support',
      'Dedicated Manager',
      'Security Audit'
    ],
    recommended: false,
  }
];

export default function Pricing() {
  return (
    <div className="space-y-32 mb-20 px-6">
      {/* Header */}
      <section className="max-w-4xl mx-auto text-center space-y-4 pt-20">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold"
        >
          // RESOURCE ALLOCATION MODELS
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl lg:text-[100px] font-black uppercase tracking-tighter leading-none"
        >
          SIMPLE <span className="text-outline">PRICING</span>
        </motion.h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium pt-4">
          Scalable investment tiers designed for maximum performance. Transact with confidence across our three primary service modules.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "brutalist-card flex flex-col h-full bg-zinc-900/40 relative group",
              plan.recommended && "border-blue-500"
            )}
          >
            {plan.recommended && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 bg-blue-500 text-white rounded-sm text-[10px] font-black tracking-widest uppercase z-20">
                RECOMMENDED_MODULE
              </div>
            )}

            <div className="flex justify-between items-start mb-10">
              <div className="w-16 h-16 rounded-xl bg-zinc-800 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <plan.icon size={32} />
              </div>
              <span className="text-xs font-mono text-zinc-700">MOD_{plan.name.toUpperCase()}</span>
            </div>

            <h3 className="text-3xl font-black uppercase tracking-tight mb-2">{plan.name}</h3>
            <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-10 leading-relaxed">{plan.desc}</p>
            
            <div className="mb-10 font-black">
               <span className="text-5xl font-mono text-white leading-none">{plan.price}</span>
               {plan.price !== 'Custom' && <span className="text-zinc-600 text-xs ml-2 tracking-widest">/PROJECT</span>}
            </div>

            <ul className="space-y-4 w-full text-left mb-12 flex-grow border-t border-zinc-800 pt-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-4 text-zinc-400 text-xs font-bold uppercase tracking-wider items-center">
                  <Check size={16} className="text-blue-500 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link to="/contact" className="w-full">
               <Button 
                 className={cn(
                   "w-full h-16 rounded-full text-xs font-black uppercase tracking-widest transition-all border-none bg-white text-black hover:bg-blue-500 hover:text-white",
                   plan.recommended ? "bg-blue-500 text-white hover:bg-white hover:text-black" : ""
                 )}
               >
                 Initiate Process
               </Button>
            </Link>
          </motion.div>
        ))}
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto space-y-20">
        <div className="space-y-4 text-center">
           <span className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.3em] font-black">// QUERY RESOLUTION</span>
           <h2 className="text-5xl font-black uppercase tracking-tighter">TECHNICAL <span className="text-outline">FAQ</span></h2>
        </div>

        <div className="space-y-6">
          <div className="brutalist-card rounded-3xl p-10 space-y-10 bg-zinc-900/40">
            {[
              { q: 'PROJECT_LATENCY', a: 'Typically, a small project takes 1-2 weeks, while larger ones can range from 4-8 weeks.' },
              { q: 'CUSTOM_LOGIC_PRICING', a: 'Yes, if your requirements don\'t fit into our set plans, we can provide a bespoke quote.' },
              { q: 'MAINTENANCE_MODELS', a: 'All plans include post-launch support and security maintenance for 1-6 months.' },
              { q: 'TRANSACTION_STRUCTURE', a: 'We usually require a 50% deposit to start and 50% on completion for most projects.' },
            ].map((faq, i) => (
              <div key={i} className="space-y-4 pb-10 border-b border-zinc-800 last:border-0 last:pb-0">
                <h4 className="text-lg font-black flex gap-4 items-center uppercase tracking-tight">
                  <HelpCircle className="text-blue-500" size={20} />
                  {faq.q}
                </h4>
                <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider leading-relaxed pl-9">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Fixed import in case I haven't added accordion
import { cn } from '@/lib/utils';
