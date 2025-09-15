import { useAuth } from '../../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Package, 
  DollarSign,
  AlertCircle
} from 'lucide-react';
import { mockProducts, mockOrders } from '../../data/mockData';

// Fonction utilitaire pour convertir les prix en FCFA
const formatFCFA = (price: number) =>
  Math.round(price * 655.957).toLocaleString('fr-FR') + ' FCFA';

export function AdminDashboard() {
  const { user, isAdmin } = useAuth();

  if (!user || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const totalProducts = mockProducts.length;
  const totalOrders = mockOrders.length;
  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);
  const lowStockProducts = mockProducts.filter(p => p.stock < 10);

  const recentOrders = mockOrders.slice(0, 5);
  const topProducts = [...mockProducts]
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Administrateur</h1>
          <p className="text-gray-600">Bienvenue, {user.name}</p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard label="Total Produits" value={totalProducts} icon={<Package className="h-8 w-8 text-blue-600" />} />
          <StatCard label="Total Commandes" value={totalOrders} icon={<ShoppingBag className="h-8 w-8 text-green-600" />} />
          <StatCard label="Chiffre d'Affaires" value={formatFCFA(totalRevenue)} icon={<DollarSign className="h-8 w-8 text-yellow-600" />} />
          <StatCard label="Stock Faible" value={lowStockProducts.length} icon={<AlertCircle className="h-8 w-8 text-red-600" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Commandes récentes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <SectionHeader title="Commandes Récentes" />
            <div className="p-6 space-y-4">
              {recentOrders.map(order => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">#{order.id}</p>
                    <p className="text-sm text-gray-600">{order.items.length} article(s)</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatFCFA(order.total)}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === 'delivered' 
                        ? 'bg-green-100 text-green-800'
                        : order.status === 'shipped'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Produits populaires */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <SectionHeader title="Produits Populaires" />
            <div className="p-6 space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.id} className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-800">{index + 1}</span>
                  </div>
                  <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 truncate">{product.name}</p>
                    <p className="text-sm text-gray-600">{product.reviews} avis</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatFCFA(product.price)}</p>
                    <p className="text-sm text-gray-600">Stock: {product.stock}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerte stock faible */}
        {lowStockProducts.length > 0 && (
          <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <AlertCircle className="h-6 w-6 text-red-600" />
              <h3 className="text-lg font-semibold text-red-800">Alerte Stock Faible</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lowStockProducts.map(product => (
                <div key={product.id} className="bg-white p-4 rounded-lg border border-red-200">
                  <div className="flex items-center space-x-3">
                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-red-600">Stock: {product.stock}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Composants utilitaires
function StatCard({ label, value, icon }: { label: string; value: string | number; icon: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className="bg-gray-100 p-3 rounded-full">{icon}</div>
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="p-6 border-b border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
    </div>
  );
}
