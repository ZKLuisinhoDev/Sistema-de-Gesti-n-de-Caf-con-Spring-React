import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { Toast } from 'primereact/toast';
import { useNavigate } from 'react-router-dom';

const Cosechas = () => {
    const [cosechas, setCosechas] = useState([]);
    const [lotes, setLotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dialog, setDialog] = useState(false);
    const [form, setForm] = useState({ fecha: new Date(), kilosRecolectados: 0, calidad: 'SUPREMO', loteId: null });
    const toast = useRef(null);
    const navigate = useNavigate();

    const calidades = [
        { label: 'EXTRA', value: 'EXTRA' },
        { label: 'SUPREMO', value: 'SUPREMO' },
        { label: 'PASILLA', value: 'PASILLA' }
    ];

    useEffect(() => {
        fetchCosechas();
        fetchLotes();
    }, []);

    const fetchCosechas = async () => {
        try {
            const res = await api.get('/cosechas');
            setCosechas(res.data.content || []);
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al cargar cosechas' });
        } finally {
            setLoading(false);
        }
    };

    const fetchLotes = async () => {
        try {
            const res = await api.get('/lotes');
            setLotes(res.data.content || []);
        } catch (err) {}
    };

    const save = async () => {
        try {
            await api.post('/cosechas', { ...form, fecha: form.fecha.toISOString().split('T')[0] });
            toast.current.show({ severity: 'success', summary: 'Éxito', detail: 'Cosecha registrada' });
            setDialog(false);
            setForm({ fecha: new Date(), kilosRecolectados: 0, calidad: 'SUPREMO', loteId: null });
            fetchCosechas();
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al guardar' });
        }
    };

    return (
        <div className="p-8">
            <Toast ref={toast} />
            <div className="max-w-6xl mx-auto">
                <header className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                        <Button icon="pi pi-arrow-left" rounded text className="bg-gray-900" onClick={() => navigate('/dashboard')} />
                        <div>
                            <h1 className="text-3xl font-bold">Cosechas Diarias</h1>
                            <p className="text-gray-400">Registra la recolección de café de tus lotes.</p>
                        </div>
                    </div>
                    <Button label="Registrar Cosecha" icon="pi pi-plus" className="bg-amber-500 border-none text-gray-900 font-bold" onClick={() => setDialog(true)} />
                </header>

                <div className="card bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
                    <DataTable value={cosechas} loading={loading} paginator rows={10} className="p-datatable-sm">
                        <Column field="fecha" header="Fecha" sortable></Column>
                        <Column field="kilosRecolectados" header="Kilos" sortable body={(row) => <span className="font-bold text-amber-500">{row.kilosRecolectados} kg</span>}></Column>
                        <Column field="calidad" header="Calidad" sortable body={(row) => (
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${row.calidad === 'SUPREMO' ? 'bg-green-500/20 text-green-500' : 'bg-amber-500/20 text-amber-500'}`}>
                                {row.calidad}
                            </span>
                        )}></Column>
                        <Column field="loteId" header="Lote ID"></Column>
                        <Column header="Acciones" body={() => <Button icon="pi pi-trash" rounded severity="danger" text />}></Column>
                    </DataTable>
                </div>

                <Dialog visible={dialog} style={{ width: '450px' }} header="Nueva Cosecha" modal onHide={() => setDialog(false)}
                    footer={
                        <div className="flex gap-2">
                            <Button label="Cancelar" icon="pi pi-times" text onClick={() => setDialog(false)} />
                            <Button label="Guardar" icon="pi pi-check" onClick={save} className="bg-amber-500 border-none text-gray-900 font-bold" />
                        </div>
                    }>
                    <div className="flex flex-col gap-4 mt-4">
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Fecha</label>
                            <Calendar value={form.fecha} onChange={(e) => setForm({...form, fecha: e.value})} dateFormat="yy-mm-dd" className="w-full" />
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Kilos Recolectados</label>
                            <InputNumber value={form.kilosRecolectados} onValueChange={(e) => setForm({...form, kilosRecolectados: e.value})} className="w-full" min={0} />
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Calidad</label>
                            <Dropdown value={form.calidad} options={calidades} onChange={(e) => setForm({...form, calidad: e.value})} className="w-full" />
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Lote</label>
                            <Dropdown value={form.loteId} options={lotes} optionLabel="nombre" optionValue="id" 
                                onChange={(e) => setForm({...form, loteId: e.value})} placeholder="Selecciona un Lote" className="w-full" />
                        </div>
                    </div>
                </Dialog>
            </div>
        </div>
    );
};

export default Cosechas;
