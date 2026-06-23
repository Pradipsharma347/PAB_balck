import { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Trash2, Mail, MessageSquare, Users, LayoutDashboard } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const contactSnap = await getDocs(query(collection(db, 'contacts'), orderBy('submittedAt', 'desc')));
      setContacts(contactSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      
      const subSnap = await getDocs(query(collection(db, 'newsletters'), orderBy('subscribedAt', 'desc')));
      setSubscribers(subSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (error) {
      console.error(error);
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (col: string, id: string) => {
    if (!confirm('Are you sure you want to delete this?')) return;
    try {
      await deleteDoc(doc(db, col, id));
      toast.success('Item deleted');
      fetchData();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold flex items-center gap-3">
             <LayoutDashboard className="text-primary-600" size={32} /> 
             Admin Dashboard
          </h1>
          <p className="text-zinc-500">Manage your business submissions and settings.</p>
        </div>
        <Button onClick={fetchData} variant="outline" className="rounded-full shadow-lg">Refresh Data</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-3xl border-none shadow-xl bg-primary-600 text-white overflow-hidden relative">
           <CardHeader>
             <CardTitle className="text-xl opacity-80 uppercase tracking-widest flex items-center gap-2">
                <MessageSquare size={18} /> Contacts
             </CardTitle>
           </CardHeader>
           <CardContent>
             <p className="text-6xl font-bold font-display">{contacts.length}</p>
             <div className="absolute -bottom-6 -right-6 opacity-20 rotate-12">
                <MessageSquare size={120} />
             </div>
           </CardContent>
        </Card>
        
        <Card className="rounded-3xl border-none shadow-xl bg-indigo-600 text-white overflow-hidden relative">
           <CardHeader>
             <CardTitle className="text-xl opacity-80 uppercase tracking-widest flex items-center gap-2">
                <Mail size={18} /> Subscribers
             </CardTitle>
           </CardHeader>
           <CardContent>
             <p className="text-6xl font-bold font-display">{subscribers.length}</p>
             <div className="absolute -bottom-6 -right-6 opacity-20 rotate-12">
                <Mail size={120} />
             </div>
           </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-xl bg-zinc-900 text-white overflow-hidden relative">
           <CardHeader>
             <CardTitle className="text-xl opacity-80 uppercase tracking-widest flex items-center gap-2">
                <Users size={18} /> Active Users
             </CardTitle>
           </CardHeader>
           <CardContent>
             <p className="text-6xl font-bold font-display">1</p>
             <div className="absolute -bottom-6 -right-6 opacity-20 rotate-12">
                <Users size={120} />
             </div>
           </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="contacts" className="space-y-6">
        <TabsList className="rounded-full h-14 p-1.5 glass shadow-inner border-zinc-200 dark:border-zinc-800">
           <TabsTrigger value="contacts" className="rounded-full px-8 h-full text-base font-bold data-[state=active]:bg-primary-600 data-[state=active]:text-white">Contacts</TabsTrigger>
           <TabsTrigger value="newsletters" className="rounded-full px-8 h-full text-base font-bold data-[state=active]:bg-primary-600 data-[state=active]:text-white">Newsletter</TabsTrigger>
        </TabsList>

        <TabsContent value="contacts">
           <div className="grid grid-cols-1 gap-4">
              {contacts.map(c => (
                <Card key={c.id} className="rounded-2xl border-zinc-200 dark:border-zinc-800 overflow-hidden group">
                  <div className="p-6 flex flex-col sm:flex-row justify-between gap-6">
                    <div className="space-y-2">
                       <div className="flex items-center gap-3">
                          <h4 className="text-xl font-bold uppercase tracking-tight">{c.name}</h4>
                          <span className="text-zinc-400 text-xs font-mono">{c.submittedAt?.toDate().toLocaleString()}</span>
                       </div>
                       <p className="text-primary-600 font-medium">{c.email}</p>
                       <p className="text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 mt-4 leading-relaxed italic animate-in fade-in slide-in-from-left-4">
                         "{c.message}"
                       </p>
                    </div>
                    <Button 
                       variant="destructive" 
                       size="icon" 
                       onClick={() => deleteItem('contacts', c.id)}
                       className="rounded-xl shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                       <Trash2 size={20} />
                    </Button>
                  </div>
                </Card>
              ))}
              {contacts.length === 0 && <p className="text-center py-20 text-zinc-500 italic">No contact submissions found.</p>}
           </div>
        </TabsContent>

        <TabsContent value="newsletters">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subscribers.map(s => (
                <Card key={s.id} className="rounded-2xl border-zinc-200 dark:border-zinc-800 group relative">
                   <div className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 flex items-center justify-center">
                            <Mail size={20} />
                         </div>
                         <div>
                            <p className="font-bold">{s.email}</p>
                            <p className="text-xs text-zinc-500">{s.subscribedAt?.toDate().toLocaleDateString()}</p>
                         </div>
                      </div>
                      <Button 
                         variant="ghost" 
                         size="icon" 
                         onClick={() => deleteItem('newsletters', s.id)}
                         className="rounded-full text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                         <Trash2 size={16} />
                      </Button>
                   </div>
                </Card>
              ))}
              {subscribers.length === 0 && <p className="col-span-full text-center py-20 text-zinc-500 italic">No newsletter subscribers yet.</p>}
           </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
