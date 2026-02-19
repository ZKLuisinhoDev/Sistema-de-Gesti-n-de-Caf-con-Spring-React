import { useState } from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-950">
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
            <main className="flex-1 overflow-x-hidden">
                {children}
            </main>
        </div>
    );
};

export default Layout;
