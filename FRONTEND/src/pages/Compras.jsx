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

const Compras = () => {
    const [compras, setCompras] = useState([]);
    const [sedes, setSedes] = useState([]);
    const [caficultores, setCaficultores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dialog, setDialog] = useState(false);
    const [form, setForm] = useState({ fecha: new Date(), kilos: 0, precioPorKilo: 0, calidad: 'SUPREMO', sedeId: null, caficultorId: null });
    const toast = useRef(null);
    const navigate = useNavigate();

    const calidades = [
        { label: 'EXTRA', value: 'EXTRA' },
        { label: 'SUPREMO', value: 'SUPREMO' },
        { label: 'PASILLA', value: 'PASILLA' }
    ];

    useEffect(() => {
        fetchCompras();
        fetchSedes();
        fetchCaficultores();
    }, []);

    const fetchCompras = async () => {
        try {
            const res = await api.get('/compras');
            setCompras(res.data.content || []);
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al cargar compras' });
        } finally {
            setLoading(false);
        }
    };

    const fetchSedes = async () => {
        try {
            const res = await api.get('/sedes');
            setSedes(res.data.content || []);
        } catch (err) {}
    };

    const fetchCaficultores = async () => {
        try {
            const res = await api.get('/caficultores');
            setCaficultores(res.data.content || []);
        } catch (err) {}
    };

    const save = async () => {
        try {
            await api.post('/compras', { ...form, fecha: form.fecha.toISOString().split('T')[0] });
            toast.current.show({ severity: 'success', summary: 'Éxito', detail: 'Compra registrada' });
            setDialog(false);
            setForm({ fecha: new Date(), kilos: 0, precioPorKilo: 0, calidad: 'SUPREMO', sedeId: null, caficultorId: null });
            fetchCompras();
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al guardar (revisa si hay inventario para esa sede)' });
        }
    };

    return (
        <div className="p-8">
            <Toast ref={toast} />
            <div className="max-w-7xl mx-auto">
                <header className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                        <Button icon="pi pi-arrow-left" rounded text className="bg-gray-900" onClick={() => navigate('/dashboard')} />
                        <div>
                            <h1 className="text-3xl font-bold">Compras de Café</h1>
                            <p className="text-gray-400">Gestiona la adquisición de café y actualiza el inventario.</p>
                        </div>
                    </div>
                    <Button label="Registrar Compra" icon="pi pi-plus" className="bg-amber-500 border-none text-gray-900 font-bold" onClick={() => setDialog(true)} />
                </header>

                <div className="card bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
                    <DataTable value={compras} loading={loading} paginator rows={10} className="p-datatable-sm">
                        <Column field="fecha" header="Fecha" sortable></Column>
                        <Column field="kilos" header="Kilos" sortable body={(row) => `${row.kilos} kg`}></Column>
                        <Column field="precioPorKilo" header="Precio/Kg" sortable body={(row) => `$${row.precioPorKilo.toLocaleString()}`}></Column>
                        <Column field="total" header="Total" sortable body={(row) => <span className="font-bold text-green-500">$${row.total.toLocaleString()}</span>}></Column>
                        <Column field="calidad" header="Calidad" sortable body={(row) => <span className="text-xs bg-gray-800 px-2 py-1 rounded">{row.calidad}</span>}></Column>
                        <Column field="sedeId" header="Sede ID"></Column>
                        <Column field="caficultorId" header="Caficultor ID"></Column>
                    </DataTable>
                </div>

                <Dialog visible={dialog} style={{ width: '500px' }} header="Registrar Nueva Compra" modal onHide={() => setDialog(false)}
                    footer={
                        <div className="flex gap-2">
                            <Button label="Cancelar" icon="pi pi-times" text onClick={() => setDialog(false)} />
                            <Button label="Guardar y Actualizar Inventario" icon="pi pi-check" onClick={save} className="bg-amber-500 border-none text-gray-900 font-bold" />
                        </div>
                    }>
                    <div className="flex flex-col gap-4 mt-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="field">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Fecha</label>
                                <Calendar value={form.fecha} onChange={(e) => setForm({...form, fecha: e.value})} dateFormat="yy-mm-dd" className="w-full" />
                            </div>
                            <div className="field">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Calidad</label>
                                <Dropdown value={form.calidad} options={calidades} onChange={(e) => setForm({...form, calidad: e.value})} className="w-full" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="field">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Kilos</label>
                                <InputNumber value={form.kilos} onValueChange={(e) => setForm({...form, kilos: e.value})} className="w-full" min={0.1} mode="decimal" minFractionDigits={2} />
                            </div>
                            <div className="field">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Precio por Kilo</label>
                                <InputNumber value={form.precioPorKilo} onValueChange={(e) => setForm({...form, precioPorKilo: e.value})} className="w-full" mode="currency" currency="COP" locale="es-CO" />
                            </div>
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Sede</label>
                            <Dropdown value={form.sedeId} options={sedes} optionLabel="nombre" optionValue="id" 
                                onChange={(e) => setForm({...form, sedeId: e.value})} placeholder="Selecciona la Sede receptora" className="w-full" required />
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Caficultor</label>
                            <Dropdown value={form.caficultorId} options={caficultores} optionLabel="nombre" optionValue="id" 
                                onChange={(e) => setForm({...form, caficultorId: e.value})} placeholder="Selecciona el Caficultor vendedor" className="w-full" required />
                        </div>
                    </div>
                </Dialog>
            </div>
        </div>
    );
};

export default Compras;
