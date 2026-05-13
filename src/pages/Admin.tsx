import {useState, useEffect, FormEvent, ChangeEvent} from 'react';
import {useNavigate} from 'react-router-dom';
import {Trash2, Edit, Plus, Upload, Loader2, LogOut, CheckCircle2} from 'lucide-react';

interface Decoration {
  id: number;
  serviceId: string;
  title: string;
  description: string;
  price: string;
  image: string;
}

interface Service {
  id: string;
  title: string;
}

export default function Admin() {
  const [services, setServices] = useState<Service[]>([]);
  const [decorations, setDecorations] = useState<Decoration[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const navigate = useNavigate();

  // Form State
  const [editId, setEditId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image: '',
  });

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      navigate('/login');
    }
    fetchServices();
  }, [navigate]);

  useEffect(() => {
    if (selectedServiceId) {
      fetchDecorations(selectedServiceId);
    }
  }, [selectedServiceId]);

  const fetchServices = async () => {
    try {
      const res = await fetch('/api/services');
      const data = await res.json();
      setServices(data);
      if (data.length > 0) setSelectedServiceId(data[0].id);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDecorations = async (serviceId: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/decorations/${serviceId}`);
      const data = await res.json();
      setDecorations(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  const handleEdit = (decor: Decoration) => {
    setEditId(decor.id);
    setFormData({
      title: decor.title,
      description: decor.description,
      price: decor.price,
      image: decor.image,
    });
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this decoration?')) return;
    setActionLoading(true);
    try {
      await fetch(`/api/decorations/${id}`, {method: 'DELETE'});
      setDecorations(decorations.filter(d => d.id !== id));
      setStatusMsg('Deleted successfully!');
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
      setTimeout(() => setStatusMsg(''), 3000);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      if (editId) {
        await fetch(`/api/decorations/${editId}`, {
          method: 'PUT',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(formData),
        });
        setStatusMsg('Updated successfully!');
      } else {
        const res = await fetch('/api/decorations', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({...formData, serviceId: selectedServiceId}),
        });
        const data = await res.json();
        setDecorations([...decorations, {...formData, id: data.id, serviceId: selectedServiceId}]);
        setStatusMsg('Added successfully!');
      }
      setEditId(null);
      setFormData({title: '', description: '', price: '', image: ''});
      if (editId) fetchDecorations(selectedServiceId);
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
      setTimeout(() => setStatusMsg(''), 3000);
    }
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const uploadFormData = new FormData();
    uploadFormData.append('image', file);

    setActionLoading(true);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });
      const data = await res.json();
      setFormData({...formData, image: data.url});
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading && services.length === 0) {
    return <div className="p-20 text-center"><Loader2 className="animate-spin inline mr-2" /> Loading Admin...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500">Manage Sky Pop decorations & pricing</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-red-600 font-semibold hover:bg-red-50 rounded-xl transition-all">
            <LogOut size={20} /> Logout
          </button>
        </div>

        {statusMsg && (
          <div className="bg-green-100 text-green-700 p-4 rounded-xl flex items-center gap-2 animate-bounce">
            <CheckCircle2 size={20} /> {statusMsg}
          </div>
        )}

        {/* Action Form */}
        <div className="bg-white rounded-3xl shadow-sm p-8 border border-brand-pink/10">
          <h2 className="text-xl font-bold mb-6">{editId ? 'Edit Decoration' : 'Add New Decoration'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Service Category</label>
                <select 
                  value={selectedServiceId} 
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100"
                  disabled={!!editId}
                >
                  {services.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Decoration Title</label>
                <input 
                  type="text" 
                  value={formData.title} 
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100"
                  placeholder="e.g. Dreamy Pink Arch"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Price Range</label>
                <input 
                  type="text" 
                  value={formData.price} 
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100"
                  placeholder="e.g. ₹4000 - ₹8000"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
                <textarea 
                  value={formData.description} 
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100"
                  placeholder="Short description..."
                  rows={2}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Decoration Image</label>
                <div className="flex gap-4 items-center">
                  <input 
                    type="text" 
                    value={formData.image} 
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="flex-grow px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-xs"
                    placeholder="Image URL or upload below"
                  />
                  <label className="cursor-pointer p-3 bg-pink-50 text-pink-600 rounded-xl hover:bg-pink-100 transition-all">
                    <Upload size={20} />
                    <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
                  </label>
                </div>
                {formData.image && <img src={formData.image} className="h-20 mt-2 rounded-lg object-cover border" />}
              </div>
            </div>

            <div className="md:col-span-2 flex gap-4">
              <button 
                type="submit" 
                disabled={actionLoading}
                className="flex-grow py-4 rounded-xl bg-brand-luxury text-white font-bold hover:bg-brand-luxury/90 transition-all flex items-center justify-center gap-2"
              >
                {actionLoading ? <Loader2 className="animate-spin" /> : editId ? 'Save Changes' : 'Create Decoration'}
              </button>
              {editId && (
                <button 
                  type="button" 
                  onClick={() => {setEditId(null); setFormData({title: '', description: '', price: '', image: ''})}}
                  className="px-8 py-4 rounded-xl bg-gray-200 text-gray-700 font-bold"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List Section */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Decorations for {services.find(s => s.id === selectedServiceId)?.title}</h2>
            <p className="text-sm text-gray-500 font-bold">{decorations.length} Items</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {decorations.map((decor) => (
              <div key={decor.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group">
                <div className="h-40 overflow-hidden relative">
                  <img src={decor.image} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(decor)} className="p-2 bg-white/90 backdrop-blur rounded-lg text-blue-600 hover:bg-blue-50">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => handleDelete(decor.id)} className="p-2 bg-white/90 backdrop-blur rounded-lg text-red-600 hover:bg-red-50">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  <h4 className="font-bold text-sm truncate">{decor.title}</h4>
                  <p className="text-xs text-pink-500 font-bold">{decor.price}</p>
                </div>
              </div>
            ))}
            {!loading && decorations.length === 0 && (
              <div className="col-span-full py-20 text-center text-gray-400 italic">No decorations found for this category. Start by adding one!</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
