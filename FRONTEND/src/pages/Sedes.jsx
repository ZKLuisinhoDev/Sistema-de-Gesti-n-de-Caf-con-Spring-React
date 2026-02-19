import { useState, useEffect } from 'react';
import api from '../api/axios';
import { MapPin, Plus, Trash2, Edit3, Loader2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Sedes = () => {
    const [sedes, setSedes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ nombre: '', ciudad: '', direccion: '' });
    const navigate = useNavigate();

    useEffect(() => {
        fetchSedes();
    }, []);

    const fetchSedes = async () => {
        try {
            const res = await api.get('/sedes');
            setSedes(res.data.content || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/sedes', form);
            setForm({ nombre: '', ciudad: '', direccion: '' });
            setShowModal(false);
            fetchSedes();
        } catch (err) {
            alert('Error al crear sede');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Eliminar esta sede?')) {
            try {
                await api.delete(`/sedes/${id}`);
                fetchSedes();
            } catch (err) {
                alert('No se puede eliminar (posiblemente tiene registros asociados)');
            }
        }
    };

    return (
        <div className="p-8">
            <div className="max-w-6xl mx-auto">
                <header className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => navigate('/dashboard')}
                            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
                        >
                            <ArrowLeft size={24} />
                        </button>
                        <div>
                            <h1 className="text-3xl font-bold flex items-center gap-3">
                                <MapPin className="text-amber-500" /> Sedes
                            </h1>
                            <p className="text-gray-400">Gestiona las ubicaciones de tu empresa</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setShowModal(true)}
                        className="bg-amber-500 hover:bg-amber-400 text-gray-900 px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-amber-500/10"
                    >
                        <Plus size={20} /> Nueva Sede
                    </button>
                </header>

                {loading ? (
                    <div className="flex h-64 items-center justify-center">
                        <Loader2 className="animate-spin text-amber-500" size={40} />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sedes.map((sede) => (
                            <div key={sede.id} className="bg-gray-900 border border-gray-800 p-6 rounded-2xl relative group">
                                <h3 className="text-xl font-bold mb-2">{sede.nombre}</h3>
                                <div className="space-y-1 text-gray-400 text-sm">
                                    <p><span className="text-gray-600 font-medium">Ciudad:</span> {sede.ciudad}</p>
                                    <p><span className="text-gray-600 font-medium">Dirección:</span> {sede.direccion}</p>
                                </div>
                                <div className="mt-6 flex gap-2">
                                    <button className="flex-1 bg-gray-800 hover:bg-gray-700 py-2 rounded-lg text-xs font-bold transition-colors">Editar</button>
                                    <button 
                                        onClick={() => handleDelete(sede.id)}
                                        className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {showModal && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                        <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl w-full max-w-md shadow-2xl">
                            <h2 className="text-2xl font-bold mb-6">Nueva Sede</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Nombre</label>
                                    <input 
                                        className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 outline-none focus:border-amber-500"
                                        value={form.nombre}
                                        onChange={(e) => setForm({...form, nombre: e.target.value})}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Ciudad</label>
                                    <input 
                                        className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 outline-none focus:border-amber-500"
                                        value={form.ciudad}
                                        onChange={(e) => setForm({...form, ciudad: e.target.value})}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Dirección</label>
                                    <input 
                                        className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 outline-none focus:border-amber-500"
                                        value={form.direccion}
                                        onChange={(e) => setForm({...form, direccion: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="flex gap-4 mt-8">
                                    <button 
                                        type="button" 
                                        onClick={() => setShowModal(false)}
                                        className="flex-1 px-4 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                    <button 
                                        type="submit"
                                        className="flex-1 bg-amber-500 text-gray-900 px-4 py-3 rounded-xl font-bold"
                                    >
                                        Guardar
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sedes;
