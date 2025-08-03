import { useState } from "react";
import { DashboardStats } from "@/components/DashboardStats";
import { AddSaleForm } from "@/components/AddSaleForm";
import { SalesList } from "@/components/SalesList";
import { SalesChart } from "@/components/SalesChart";
import { SalesForecast } from "@/components/SalesForecast";
import { CustomerSegmentation } from "@/components/CustomerSegmentation";
import { KPICards } from "@/components/KPICards";
import { Navigation } from "@/components/Navigation";
import { Store } from "lucide-react";
// Using the exact logo from public folder

const Index = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <KPICards />
            <DashboardStats />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SalesChart />
              <SalesList />
            </div>
          </div>
        );
      case 'add-sale':
        return <AddSaleForm />;
      case 'analytics':
        return (
          <div className="space-y-6">
            <SalesForecast />
            <CustomerSegmentation />
            <SalesChart />
          </div>
        );
      case 'history':
        return <SalesList />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/lovable-uploads/21a534c3-254e-4b09-af6c-ec42f4422ac4.png" alt="Tea Traffic" className="h-10 w-10 rounded-lg" />
              <div>
                <h1 className="text-xl font-bold">Tea Traffic</h1>
                <p className="text-sm text-muted-foreground">Feel the Refreshment</p>
              </div>
            </div>
            <Store className="h-6 w-6 text-primary" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-20">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
};

export default Index;
