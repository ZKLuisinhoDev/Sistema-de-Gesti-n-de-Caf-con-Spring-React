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

const Fincas = () => {
    const [fincas, setFincas] = useState([]);
    const [caficultores, setCaficultores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [fincaDialog, setFincaDialog] = useState(false);
    const [newFinca, setNewFinca] = useState({ nombre: '', vereda: '', municipio: '', altitud: 0, caficultorId: null });
    const toast = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchFincas();
        fetchCaficultores();
    }, []);

    const fetchFincas = async () => {
        try {
            const res = await api.get('/fincas');
            setFincas(res.data.content || []);
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las fincas' });
        } finally {
            setLoading(false);
        }
    };

    const fetchCaficultores = async () => {
        try {
            const res = await api.get('/caficultores');
            setCaficultores(res.data.content || []);
        } catch (err) {}
    };

    const saveFinca = async () => {
        try {
            await api.post('/fincas', newFinca);
            toast.current.show({ severity: 'success', summary: 'Éxito', detail: 'Finca creada correctamente' });
            setFincaDialog(false);
            setNewFinca({ nombre: '', vereda: '', municipio: '', altitud: 0, caficultorId: null });
            fetchFincas();
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al crear finca' });
        }
    };

    const actionTemplate = (row) => (
        <Button icon="pi pi-trash" rounded severity="danger" onClick={() => deleteFinca(row.id)} />
    );

    const deleteFinca = async (id) => {
        if (window.confirm('¿Eliminar esta finca?')) {
            try {
                await api.delete(`/fincas/${id}`);
                fetchFincas();
            } catch (err) {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar' });
            }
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
                            <h1 className="text-3xl font-bold">Gestión de Fincas</h1>
                            <p className="text-gray-400">Administra las propiedades de tus caficultores.</p>
                        </div>
                    </div>
                    <Button label="Nueva Finca" icon="pi pi-plus" className="bg-amber-500 border-none text-gray-900 font-bold" onClick={() => setFincaDialog(true)} />
                </header>

                <div className="card bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden">
                    <DataTable value={fincas} loading={loading} paginator rows={10} className="p-datatable-sm">
                        <Column field="nombre" header="Nombre" sortable bodyClassName="font-bold text-amber-500"></Column>
                        <Column field="municipio" header="Municipio" sortable></Column>
                        <Column field="vereda" header="Vereda" sortable></Column>
                        <Column field="altitud" header="Altitud (msnm)" sortable body={(row) => `${row.altitud} m`}></Column>
                        <Column field="caficultorId" header="Caficultor ID" sortable></Column>
                        <Column body={actionTemplate} header="Acciones"></Column>
                    </DataTable>
                </div>

                <Dialog visible={fincaDialog} style={{ width: '450px' }} header="Nueva Finca" modal onHide={() => setFincaDialog(false)}
                    footer={
                        <div className="flex gap-2">
                            <Button label="Cancelar" icon="pi pi-times" text onClick={() => setFincaDialog(false)} />
                            <Button label="Guardar" icon="pi pi-check" onClick={saveFinca} className="bg-amber-500 border-none text-gray-900" />
                        </div>
                    }>
                    <div className="flex flex-col gap-4 mt-4">
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nombre</label>
                            <InputText value={newFinca.nombre} onChange={(e) => setNewFinca({...newFinca, nombre: e.target.value})} className="bg-gray-950 border-gray-800" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="field">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Municipio</label>
                                <InputText value={newFinca.municipio} onChange={(e) => setNewFinca({...newFinca, municipio: e.target.value})} className="bg-gray-950 border-gray-800" />
                            </div>
                            <div className="field">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Vereda</label>
                                <InputText value={newFinca.vereda} onChange={(e) => setNewFinca({...newFinca, vereda: e.target.value})} className="bg-gray-950 border-gray-800" />
                            </div>
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Altitud (msnm)</label>
                            <InputNumber value={newFinca.altitud} onValueChange={(e) => setNewFinca({...newFinca, altitud: e.value})} className="bg-gray-950 border-gray-800 w-full" />
                        </div>
                        <div className="field">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Caficultor</label>
                            <Dropdown value={newFinca.caficultorId} options={caficultores} optionLabel="nombre" optionValue="id" 
                                onChange={(e) => setNewFinca({...newFinca, caficultorId: e.value})} placeholder="Selecciona un Caficultor" className="bg-gray-950 border-gray-800" />
                        </div>
                    </div>
                </Dialog>
            </div>
        </div>
    );
};

export default Fincas;
