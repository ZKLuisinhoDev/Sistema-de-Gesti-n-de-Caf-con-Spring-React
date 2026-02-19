import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';

const ComingSoon = ({ title }) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-8">
            <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mb-6">
                <Construction className="text-amber-500" size={40} />
            </div>
            <h1 className="text-4xl font-bold mb-2">Módulo: {title}</h1>
            <p className="text-gray-500 text-lg mb-8">Estamos trabajando en esta sección. Estará disponible muy pronto.</p>
            <button 
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 bg-gray-900 border border-gray-800 px-6 py-3 rounded-xl hover:bg-gray-800 transition-all font-bold"
            >
                <ArrowLeft size={20} /> Volver al Dashboard
            </button>
        </div>
    );
};

export default ComingSoon;
