import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { Toast } from 'primereact/toast';
import { useNavigate } from 'react-router-dom';

const Lotes = () => {
    const [lotes, setLotes] = useState([]);
    const [fincas, setFincas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loteDialog, setLoteDialog] = useState(false);
    const [newLote, setNewLote] = useState({ nombre: '', areaHectareas: 0, variedad: '', fincaId: null });
    const toast = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchLotes();
        fetchFincas();
    }, []);

    const fetchLotes = async () => {
        try {
            const res = await api.get('/lotes');
            setLotes(res.data.content || []);
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los lotes' });
        } finally {
            setLoading(false);
        }
    };

    const fetchFincas = async () => {
        try {
            const res = await api.get('/fincas');
            setFincas(res.data.content || []);
        } catch (err) {}
    };

    const saveLote = async () => {
        try {
            await api.post('/lotes', newLote);
            toast.current.show({ severity: 'success', summary: 'Éxito', detail: 'Lote creado correctamente' });
            setLoteDialog(false);
            setNewLote({ nombre: '', areaHectareas: 0, variedad: '', fincaId: null });
            fetchLotes();
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al crear lote' });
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
                            <h1 className="text-3xl font-bold">Gestión de Lotes</h1>
                            <p className="text-gray-400">Controla la producción por variedades y áreas.</p>
                        </div>
                    </div>
                    <Button label="Nuevo Lote" icon="pi pi-plus" className="bg-amber-500 border-none text-gray-900 font-bold" onClick={() => setLoteDialog(true)} />
                </header>

                <div className="card bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
                    <DataTable value={lotes} loading={loading} paginator rows={10} className="p-datatable-sm">
                        <Column field="nombre" header="Nombre" sortable bodyClassName="font-bold text-amber-500"></Column>
                        <Column field="variedad" header="Variedad" sortable body={(row) => <span className="bg-amber-500/10 text-amber-500 px-2 py-1 rounded-md text-xs">{row.variedad}</span>}></Column>
                        <Column field="areaHectareas" header="Área (Ha)" sortable body={(row) => `${row.areaHectareas} Ha`}></Column>
                        <Column field="fincaId" header="Finca ID" sortable></Column>
                        <Column header="Acciones" body={() => <Button icon="pi pi-trash" rounded severity="danger" />}></Column>
                    </DataTable>
                </div>

                <Dialog visible={loteDialog} style={{ width: '450px' }} header="Nuevo Lote" modal onHide={() => setLoteDialog(false)}
                    footer={
                        <div className="flex gap-2">
                            <Button label="Cancelar" icon="pi pi-times" text onClick={() => setLoteDialog(false)} />
                            <Button label="Guardar" icon="pi pi-check" onClick={saveLote} className="bg-amber-500 border-none text-gray-900 font-bold" />
                        </div>
                    }>
                    <div className="flex flex-col gap-4 mt-4">
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nombre</label>
                            <InputText value={newLote.nombre} onChange={(e) => setNewLote({...newLote, nombre: e.target.value})} className="bg-gray-950 border-gray-800" />
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Variedad</label>
                            <InputText value={newLote.variedad} onChange={(e) => setNewLote({...newLote, variedad: e.target.value})} placeholder="Caturra, Castillo, Geisha..." className="bg-gray-950 border-gray-800" />
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Área (Hectáreas)</label>
                            <InputNumber value={newLote.areaHectareas} onValueChange={(e) => setNewLote({...newLote, areaHectareas: e.value})} className="bg-gray-950 border-gray-800 w-full" mode="decimal" minFractionDigits={2} />
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Finca</label>
                            <Dropdown value={newLote.fincaId} options={fincas} optionLabel="nombre" optionValue="id" 
                                onChange={(e) => setNewLote({...newLote, fincaId: e.value})} placeholder="Selecciona una Finca" className="bg-gray-950 border-gray-800" />
                        </div>
                    </div>
                </Dialog>
            </div>
        </div>
    );
};

export default Lotes;
