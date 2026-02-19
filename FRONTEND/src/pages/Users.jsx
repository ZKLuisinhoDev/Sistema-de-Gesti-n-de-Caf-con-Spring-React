import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Toast } from 'primereact/toast';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Trash, ArrowLeft } from 'lucide-react';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userDialog, setUserDialog] = useState(false);
    const [newUser, setNewUser] = useState({ username: '', email: '', password: '', role: 'OPERADOR' });
    const toast = useRef(null);
    const navigate = useNavigate();

    const roles = [
        { label: 'ADMIN', value: 'ADMIN' },
        { label: 'OPERADOR', value: 'OPERADOR' },
        { label: 'LECTOR', value: 'LECTOR' }
    ];

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los usuarios' });
        } finally {
            setLoading(false);
        }
    };

    const saveUser = async () => {
        try {
            await api.post('/auth/register', newUser);
            toast.current.show({ severity: 'success', summary: 'Éxito', detail: 'Usuario creado correctamente' });
            setUserDialog(false);
            setNewUser({ username: '', email: '', password: '', role: 'OPERADOR' });
            fetchUsers();
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Error al crear usuario' });
        }
    };

    const deleteUser = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
            try {
                await api.delete(`/users/${id}`);
                toast.current.show({ severity: 'warn', summary: 'Eliminado', detail: 'Usuario eliminado' });
                fetchUsers();
            } catch (err) {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el usuario' });
            }
        }
    };

    const actionBodyTemplate = (rowData) => {
        return (
            <Button icon="pi pi-trash" rounded severity="danger" onClick={() => deleteUser(rowData.id)} />
        );
    };

    return (
        <div className="p-8">
            <Toast ref={toast} />
            <div className="max-w-6xl mx-auto">
                <header className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                        <Button 
                            icon="pi pi-arrow-left" 
                            rounded 
                            text 
                            className="text-white bg-gray-900" 
                            onClick={() => navigate('/dashboard')} 
                        />
                        <div>
                            <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
                            <p className="text-gray-400">Crea administradores, operadores o lectores.</p>
                        </div>
                    </div>
                    <Button 
                        label="Nuevo Usuario" 
                        icon="pi pi-plus" 
                        className="bg-amber-500 border-none hover:bg-amber-400 text-gray-900 font-bold"
                        onClick={() => setUserDialog(true)} 
                    />
                </header>

                <div className="card bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
                    <DataTable value={users} loading={loading} paginator rows={10} className="p-datatable-sm"
                        style={{ background: 'transparent' }} responsiveLayout="stack">
                        <Column field="username" header="Usuario" sortable bodyClassName="font-bold text-amber-500"></Column>
                        <Column field="email" header="Email" sortable></Column>
                        <Column field="role" header="Rol" sortable body={(row) => (
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${row.role === 'ADMIN' ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'}`}>
                                {row.role}
                            </span>
                        )}></Column>
                        <Column field="createdAt" header="Creado el" body={(row) => new Date(row.createdAt).toLocaleDateString()} sortable></Column>
                        <Column body={actionBodyTemplate} header="Acciones" exportable={false} style={{ minWidth: '8rem' }}></Column>
                    </DataTable>
                </div>

                <Dialog visible={userDialog} style={{ width: '450px' }} header="Detalles del Usuario" modal className="p-fluid bg-gray-900 text-white" 
                    onHide={() => setUserDialog(false)} footer={
                        <div className="mt-4 flex gap-3">
                            <Button label="Cancelar" icon="pi pi-times" text onClick={() => setUserDialog(false)} className="text-gray-400" />
                            <Button label="Guardar" icon="pi pi-check" onClick={saveUser} className="bg-amber-500 border-none text-gray-900 font-bold" />
                        </div>
                    }>
                    <div className="flex flex-col gap-4 mt-4">
                        <div className="field">
                            <label htmlFor="username" className="block text-xs font-bold text-gray-500 uppercase mb-1">Nombre de Usuario</label>
                            <InputText id="username" value={newUser.username} onChange={(e) => setNewUser({...newUser, username: e.target.value})} required autoFocus className="bg-gray-950 border-gray-800 text-white" />
                        </div>
                        <div className="field">
                            <label htmlFor="email" className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
                            <InputText id="email" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} required className="bg-gray-950 border-gray-800 text-white" />
                        </div>
                        <div className="field">
                            <label htmlFor="password" className="block text-xs font-bold text-gray-500 uppercase mb-1">Contraseña</label>
                            <InputText id="password" type="password" value={newUser.password} onChange={(e) => setNewUser({...newUser, password: e.target.value})} required className="bg-gray-950 border-gray-800 text-white" />
                        </div>
                        <div className="field">
                            <label htmlFor="role" className="block text-xs font-bold text-gray-500 uppercase mb-1">Rol</label>
                            <Dropdown value={newUser.role} options={roles} onChange={(e) => setNewUser({...newUser, role: e.value})} placeholder="Selecciona un Rol" className="bg-gray-950 border-gray-800 text-white" />
                        </div>
                    </div>
                </Dialog>
            </div>
        </div>
    );
};

export default Users;
