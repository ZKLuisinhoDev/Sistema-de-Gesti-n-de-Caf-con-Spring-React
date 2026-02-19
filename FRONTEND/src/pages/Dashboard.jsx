import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { 
    Users, MapPin, Layers as LayersIcon, 
    ShoppingCart, Shovel, Database, TrendingUp, DollarSign, Package
} from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const [stats, setStats] = useState({
        totalSedes: 0,
        totalCaficultores: 0,
        totalFincas: 0,
        totalKilosComprados: 0,
        inversionTotal: 0,
        totalLotes: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get('/dashboard/stats');
            setStats(res.data);
        } catch (err) {
            console.error("Error fetching stats", err);
        } finally {
            setLoading(false);
        }
    };

    const modules = [
        { name: 'Sedes', icon: MapPin, color: 'bg-blue-600', path: '/sedes', desc: 'Ubicaciones y bodegas' },
        { name: 'Caficultores', icon: Users, color: 'bg-green-600', path: '/caficultores', desc: 'Proveedores asociados' },
        { name: 'Fincas', icon: Database, color: 'bg-purple-600', path: '/fincas', desc: 'Propiedades rurales' },
        { name: 'Lotes', icon: LayersIcon, color: 'bg-amber-600', path: '/lotes', desc: 'Zonas de cultivo' },
        { name: 'Cosechas', icon: Shovel, color: 'bg-red-600', path: '/cosechas', desc: 'Recolección diaria' },
        { name: 'Compras', icon: ShoppingCart, color: 'bg-indigo-600', path: '/compras', desc: 'Adquisición de café' },
        { name: 'Inventario', icon: Package, color: 'bg-teal-600', path: '/inventario', desc: 'Stock en tiempo real' },
    ];

    const StatCard = ({ title, value, icon: Icon, color, subText }) => (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg flex">
            <div className={`${color} w-3 flex-shrink-0`}></div>
            <div className="p-5 flex-1">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">{title}</p>
                        <h3 className="text-2xl font-black text-white">{value}</h3>
                        {subText && <p className="text-[10px] text-gray-500 mt-1 font-medium">{subText}</p>}
                    </div>
                    <div className={`${color}/10 p-3 rounded-xl`}>
                        <Icon className={`${color.replace('bg-', 'text-')}`} size={20} />
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="p-8 lg:p-12">
            <header className="mb-12">
                <div className="flex justify-between items-end">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                            Hola, {user.username} <span className="text-amber-500">👋</span>
                        </h1>
                        <p className="text-gray-500 mt-2 text-lg font-medium">Panel de control unificado de Coffee Manager.</p>
                    </motion.div>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-6 mb-12">
                <StatCard title="Total Kilos" value={`${stats.totalKilosComprados.toLocaleString()} kg`} icon={Package} color="bg-blue-600" subText="Compras netas" />
                <StatCard title="Inversión" value={`$${stats.inversionTotal.toLocaleString()}`} icon={DollarSign} color="bg-green-600" subText="Histórico" />
                <StatCard title="Caficultores" value={stats.totalCaficultores} icon={Users} color="bg-purple-600" subText="Activos" />
                <StatCard title="Fincas" value={stats.totalFincas} icon={Database} color="bg-red-600" subText="Registradas" />
                <StatCard title="Lotes" value={stats.totalLotes} icon={LayersIcon} color="bg-amber-600" subText="Producción" />
                <StatCard title="Sedes" value={stats.totalSedes} icon={MapPin} color="bg-indigo-600" subText="Operativas" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
                <div className="xl:col-span-2">
                    <h2 className="text-xl font-bold mb-8 flex items-center gap-3 tracking-tight">
                        <TrendingUp className="text-amber-500" size={24} /> Módulos Operativos
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {modules.map((mod, index) => (
                            <motion.div 
                                key={mod.name} 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => navigate(mod.path)}
                                className="bg-gray-900 border border-gray-800 p-8 rounded-3xl hover:border-amber-500/40 transition-all group cursor-pointer shadow-xl relative overflow-hidden"
                            >
                                <div className={`w-14 h-14 ${mod.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-black/40 relative z-10`}>
                                    <mod.icon size={28} className="text-white" />
                                </div>
                                <h3 className="text-xl font-black mb-2 relative z-10 tracking-tight">{mod.name}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed relative z-10 font-medium">{mod.desc}</p>
                                <div className="mt-8 flex items-center text-amber-500 text-[10px] font-black uppercase tracking-widest gap-2 opacity-0 group-hover:opacity-100 transition-opacity relative z-10">
                                    Entrar al módulo <TrendingUp size={14} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl shadow-2xl">
                        <h3 className="text-lg font-black mb-6 tracking-tight uppercase text-gray-400 text-[10px]">Acciones Rápidas</h3>
                        <div className="space-y-4">
                            <button onClick={() => navigate('/compras')} className="w-full flex items-center justify-between p-5 bg-gray-800/30 hover:bg-amber-500/10 hover:border-amber-500/30 rounded-2xl border border-gray-800 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white"><ShoppingCart size={20} /></div>
                                    <span className="font-bold text-sm">Registrar Compra</span>
                                </div>
                                <span className="pi pi-plus text-gray-700 group-hover:text-amber-500 transition-colors"></span>
                            </button>
                            <button onClick={() => navigate('/cosechas')} className="w-full flex items-center justify-between p-5 bg-gray-800/30 hover:bg-amber-500/10 hover:border-amber-500/30 rounded-2xl border border-gray-800 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center text-white"><Shovel size={20} /></div>
                                    <span className="font-bold text-sm">Añadir Cosecha</span>
                                </div>
                                <span className="pi pi-plus text-gray-700 group-hover:text-amber-500 transition-colors"></span>
                            </button>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-amber-500 to-amber-700 p-8 rounded-3xl shadow-xl text-gray-950 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <h3 className="text-xl font-black mb-2 tracking-tight">Soporte Vital</h3>
                        <p className="text-sm font-bold leading-relaxed opacity-80 mb-8">¿Necesitas ayuda con el reporte de inventarios o lotes?</p>
                        <button className="w-full bg-gray-950 text-white py-4 rounded-2xl font-black text-xs transition-all uppercase tracking-widest hover:scale-[1.02]">
                            Pedir Ayuda
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
