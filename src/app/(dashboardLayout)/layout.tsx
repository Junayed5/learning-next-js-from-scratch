import React from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <DashboardSidebar/>
            <main className="md:ml-64">
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;