import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { useNavigate } from 'react-router-dom';
import { Package, RefreshCw, ArrowLeft } from 'lucide-react';

const Inventario = () => {
    const [inventarios, setInventarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dialog, setDialog] = useState(false);
    const [selectedInv, setSelectedInv] = useState(null);
    const [newStock, setNewStock] = useState(0);
    const toast = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchInventarios();
    }, []);

    const fetchInventarios = async () => {
        try {
            const res = await api.get('/inventario');
            setInventarios(res.data.content || []);
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al cargar inventario' });
        } finally {
            setLoading(false);
        }
    };

    const updateStock = async () => {
        try {
            // Assumes there's a PUT /api/inventario/{id} endpoint or similar
            // For now, let's just refresh as the inventory updates with purchases
            toast.current.show({ severity: 'info', summary: 'Actualizando', detail: 'El inventario se sincroniza con las compras.' });
            setDialog(false);
            fetchInventarios();
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al actualizar' });
        }
    };

    const statusBodyTemplate = (rowData) => {
        const severity = rowData.kilosDisponibles < 100 ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500';
        return <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${severity}`}>
            {rowData.kilosDisponibles < 100 ? 'STOCK BAJO' : 'OK'}
        </span>;
    };

    return (
        <div className="p-8 text-white font-sans">
            <Toast ref={toast} />
            <div className="max-w-6xl mx-auto">
                <header className="flex justify-between items-center mb-10">
                    <div className="flex items-center gap-4">
                        <Button icon="pi pi-arrow-left" rounded text className="bg-gray-900 !text-white" onClick={() => navigate('/dashboard')} />
                        <div>
                            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                                <Package className="text-amber-500" /> Control de Inventario
                            </h1>
                            <p className="text-gray-500 font-medium">Stock disponible por sede en tiempo real.</p>
                        </div>
                    </div>
                    <Button icon="pi pi-refresh" label="Sincronizar" className="bg-gray-900 border border-gray-800 text-gray-300 font-bold px-6" onClick={fetchInventarios} />
                </header>

                <div className="card bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl p-4">
                    <DataTable value={inventarios} loading={loading} paginator rows={10} className="custom-table" responsiveLayout="stack">
                        <Column field="id" header="ID"></Column>
                        <Column field="sedeId" header="Sede ID" sortable bodyClassName="font-black text-amber-500"></Column>
                        <Column field="kilosDisponibles" header="Kilos en Stock" sortable body={(row) => (
                            <div className="flex items-center gap-2">
                                <span className="text-xl font-bold">{row.kilosDisponibles.toLocaleString()}</span>
                                <span className="text-xs text-gray-500">kg</span>
                            </div>
                        )}></Column>
                        <Column header="Estado" body={statusBodyTemplate}></Column>
                        <Column field="ultimaActualizacion" header="Último Movimiento" sortable body={(row) => new Date(row.ultimaActualizacion).toLocaleString()}></Column>
                        <Column header="Acciones" body={(row) => (
                            <Button icon="pi pi-pencil" text className="text-amber-500" onClick={() => { setSelectedInv(row); setNewStock(row.kilosDisponibles); setDialog(true); }} />
                        )}></Column>
                    </DataTable>
                </div>

                <Dialog visible={dialog} header="Ajuste de Stock Manual" modal onHide={() => setDialog(false)} className="bg-gray-900 text-white" style={{ width: '400px' }}
                    footer={
                        <div className="flex gap-2">
                            <Button label="Cancelar" text onClick={() => setDialog(false)} className="text-gray-500" />
                            <Button label="Confirmar" onClick={updateStock} className="bg-amber-500 border-none text-gray-900 font-black" />
                        </div>
                    }>
                    <div className="mt-4 space-y-4 font-sans">
                        <p className="text-sm text-gray-400">Ajuste manual para la sede <span className="text-white font-bold">{selectedInv?.sedeId}</span>.</p>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2 tracking-widest">Kilos Disponibles</label>
                            <InputNumber value={newStock} onValueChange={(e) => setNewStock(e.value)} className="w-full !bg-gray-950" min={0} suffix=" kg" />
                        </div>
                    </div>
                </Dialog>
            </div>
            <style>{`
                .custom-table .p-datatable-thead > tr > th { background: transparent; border-bottom: 2px solid #1f2937; color: #9ca3af; text-transform: uppercase; font-size: 10px; font-weight: 800; padding: 1.5rem 1rem; }
                .custom-table .p-datatable-tbody > tr { background: transparent; border-bottom: 1px solid #1f2937; color: #e5e7eb; transition: background 0.2s; }
                .custom-table .p-datatable-tbody > tr:hover { background: rgba(245, 158, 11, 0.05); }
                .custom-table .p-datatable-tbody > tr > td { padding: 1.5rem 1rem; }
                .custom-table .p-paginator { background: transparent; border: none; padding: 1rem; }
                .custom-table .p-paginator button { color: #9ca3af; }
                .custom-table .p-paginator .p-highlight { background: #f59e0b20; color: #f59e0b; }
            `}</style>
        </div>
    );
};

export default Inventario;
