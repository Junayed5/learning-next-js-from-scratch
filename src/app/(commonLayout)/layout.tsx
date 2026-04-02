import Footer from '@/components/Footer';
import Navbar from '@/components/navbar';
import React from 'react';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Navbar />
            <div className="min-h-dvh">{children}</div>
            <Footer />
        </div>
    );
};

export default DashboardLayout;