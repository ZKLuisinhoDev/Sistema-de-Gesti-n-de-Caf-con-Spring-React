import { useNavigate, useLocation } from 'react-router-dom';
import { 
    Coffee, LayoutDashboard, Users, MapPin, Layers as LayersIcon, 
    ShoppingCart, Shovel, Database, LogOut, UserCheck, Package, 
    ChevronLeft, ChevronRight, Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const Sidebar = ({ collapsed, setCollapsed }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const modules = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', color: 'text-amber-500' },
        { name: 'Sedes', icon: MapPin, path: '/sedes', color: 'text-blue-500' },
        { name: 'Caficultores', icon: Users, path: '/caficultores', color: 'text-green-500' },
        { name: 'Fincas', icon: Database, path: '/fincas', color: 'text-purple-500' },
        { name: 'Lotes', icon: LayersIcon, path: '/lotes', color: 'text-amber-600' },
        { name: 'Cosechas', icon: Shovel, path: '/cosechas', color: 'text-red-500' },
        { name: 'Compras', icon: ShoppingCart, path: '/compras', color: 'text-indigo-500' },
        { name: 'Inventario', icon: Package, path: '/inventario', color: 'text-teal-500' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <motion.aside 
            animate={{ width: collapsed ? 80 : 280 }}
            className="bg-gray-900 border-r border-gray-800 flex flex-col sticky top-0 h-screen z-50 shadow-2xl overflow-hidden"
        >
            {/* Header / Logo */}
            <div className={`p-6 border-b border-gray-800 flex items-center ${collapsed ? 'justify-center' : 'gap-4'} bg-gray-900/50 h-24`}>
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
                    <Coffee className="text-gray-950 w-6 h-6" />
                </div>
                {!collapsed && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <span className="font-black text-xl tracking-tight block">COFFEE</span>
                        <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mt-[-4px] block">Manager</span>
                    </motion.div>
                )}
            </div>

            {/* Collapse Toggle */}
            <button 
                onClick={() => setCollapsed(!collapsed)}
                className="absolute top-20 -right-3 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-gray-950 shadow-lg z-50 hover:scale-110 transition-transform"
            >
                {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </button>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8 scrollbar-hide">
                <div>
                    {!collapsed && <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Menú Principal</p>}
                    <nav className="space-y-1">
                        {modules.map((mod) => (
                            <button 
                                key={mod.name} 
                                onClick={() => navigate(mod.path)} 
                                className={`w-full flex items-center ${collapsed ? 'justify-center' : 'gap-4 px-4'} py-3.5 rounded-xl font-bold transition-all group relative
                                    ${isActive(mod.path) ? 'bg-amber-500/10 text-amber-500' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                            >
                                <mod.icon size={20} className={isActive(mod.path) ? 'text-amber-500' : 'group-hover:text-amber-500 transition-colors'} />
                                {!collapsed && <span>{mod.name}</span>}
                                {isActive(mod.path) && !collapsed && (
                                    <motion.div layoutId="activeNav" className="absolute left-0 w-1 h-6 bg-amber-500 rounded-r-full" />
                                )}
                            </button>
                        ))}
                    </nav>
                </div>

                {user.role === 'ADMIN' && (
                    <div>
                        {!collapsed && <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Administración</p>}
                        <nav className="space-y-1">
                            <button 
                                onClick={() => navigate('/users')} 
                                className={`w-full flex items-center ${collapsed ? 'justify-center' : 'gap-4 px-4'} py-3.5 rounded-xl font-bold transition-all group relative
                                    ${isActive('/users') ? 'bg-teal-500/10 text-teal-500' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                            >
                                <UserCheck size={20} className={isActive('/users') ? 'text-teal-400' : 'group-hover:text-teal-400 transition-colors'} />
                                {!collapsed && <span>Usuarios</span>}
                            </button>
                        </nav>
                    </div>
                )}
            </div>

            {/* Profile / Logout */}
            <div className="p-4 border-t border-gray-800 bg-gray-900/80">
                {!collapsed ? (
                    <div className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-2xl mb-2 border border-gray-700/50">
                        <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-gray-950 font-black text-xs">
                            {user.username?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold truncate tracking-tight">{user.username}</p>
                            <p className="text-[9px] text-amber-500 font-black uppercase tracking-widest">{user.role}</p>
                        </div>
                    </div>
                ) : (
                    <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-gray-950 font-black text-sm mx-auto mb-2">
                        {user.username?.charAt(0).toUpperCase()}
                    </div>
                )}
                <button 
                    onClick={handleLogout}
                    className={`w-full flex items-center ${collapsed ? 'justify-center' : 'gap-3 px-4'} py-3 text-red-500/80 hover:bg-red-500/10 rounded-xl transition-all text-xs font-bold group`}
                >
                    <LogOut size={18} />
                    {!collapsed && <span>Sair del Sistema</span>}
                </button>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
