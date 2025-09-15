import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAuth } from '../../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { ShoppingBag, Package, DollarSign, AlertCircle } from 'lucide-react';
import { mockProducts, mockOrders } from '../../data/mockData';
// Fonction utilitaire pour convertir les prix en FCFA
const formatFCFA = (price) => Math.round(price * 655.957).toLocaleString('fr-FR') + ' FCFA';
export function AdminDashboard() {
    const { user, isAdmin } = useAuth();
    if (!user || !isAdmin) {
        return _jsx(Navigate, { to: "/login", replace: true });
    }
    const totalProducts = mockProducts.length;
    const totalOrders = mockOrders.length;
    const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);
    const lowStockProducts = mockProducts.filter(p => p.stock < 10);
    const recentOrders = mockOrders.slice(0, 5);
    const topProducts = [...mockProducts]
        .sort((a, b) => b.reviews - a.reviews)
        .slice(0, 5);
    return (_jsx("div", { className: "min-h-screen bg-gray-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [_jsxs("div", { className: "mb-8", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 mb-2", children: "Dashboard Administrateur" }), _jsxs("p", { className: "text-gray-600", children: ["Bienvenue, ", user.name] })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8", children: [_jsx(StatCard, { label: "Total Produits", value: totalProducts, icon: _jsx(Package, { className: "h-8 w-8 text-blue-600" }) }), _jsx(StatCard, { label: "Total Commandes", value: totalOrders, icon: _jsx(ShoppingBag, { className: "h-8 w-8 text-green-600" }) }), _jsx(StatCard, { label: "Chiffre d'Affaires", value: formatFCFA(totalRevenue), icon: _jsx(DollarSign, { className: "h-8 w-8 text-yellow-600" }) }), _jsx(StatCard, { label: "Stock Faible", value: lowStockProducts.length, icon: _jsx(AlertCircle, { className: "h-8 w-8 text-red-600" }) })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8", children: [_jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-200", children: [_jsx(SectionHeader, { title: "Commandes R\u00E9centes" }), _jsx("div", { className: "p-6 space-y-4", children: recentOrders.map(order => (_jsxs("div", { className: "flex items-center justify-between p-4 bg-gray-50 rounded-lg", children: [_jsxs("div", { children: [_jsxs("p", { className: "font-medium text-gray-900", children: ["#", order.id] }), _jsxs("p", { className: "text-sm text-gray-600", children: [order.items.length, " article(s)"] })] }), _jsxs("div", { className: "text-right", children: [_jsx("p", { className: "font-semibold text-gray-900", children: formatFCFA(order.total) }), _jsx("span", { className: `inline-block px-2 py-1 rounded-full text-xs font-medium ${order.status === 'delivered'
                                                            ? 'bg-green-100 text-green-800'
                                                            : order.status === 'shipped'
                                                                ? 'bg-blue-100 text-blue-800'
                                                                : 'bg-yellow-100 text-yellow-800'}`, children: order.status })] })] }, order.id))) })] }), _jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-200", children: [_jsx(SectionHeader, { title: "Produits Populaires" }), _jsx("div", { className: "p-6 space-y-4", children: topProducts.map((product, index) => (_jsxs("div", { className: "flex items-center space-x-4", children: [_jsx("div", { className: "flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center", children: _jsx("span", { className: "text-sm font-medium text-blue-800", children: index + 1 }) }), _jsx("img", { src: product.image, alt: product.name, className: "w-12 h-12 object-cover rounded-lg" }), _jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "font-medium text-gray-900 truncate", children: product.name }), _jsxs("p", { className: "text-sm text-gray-600", children: [product.reviews, " avis"] })] }), _jsxs("div", { className: "text-right", children: [_jsx("p", { className: "font-semibold text-gray-900", children: formatFCFA(product.price) }), _jsxs("p", { className: "text-sm text-gray-600", children: ["Stock: ", product.stock] })] })] }, product.id))) })] })] }), lowStockProducts.length > 0 && (_jsxs("div", { className: "mt-8 bg-red-50 border border-red-200 rounded-xl p-6", children: [_jsxs("div", { className: "flex items-center space-x-2 mb-4", children: [_jsx(AlertCircle, { className: "h-6 w-6 text-red-600" }), _jsx("h3", { className: "text-lg font-semibold text-red-800", children: "Alerte Stock Faible" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: lowStockProducts.map(product => (_jsx("div", { className: "bg-white p-4 rounded-lg border border-red-200", children: _jsxs("div", { className: "flex items-center space-x-3", children: [_jsx("img", { src: product.image, alt: product.name, className: "w-12 h-12 object-cover rounded-lg" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-gray-900", children: product.name }), _jsxs("p", { className: "text-sm text-red-600", children: ["Stock: ", product.stock] })] })] }) }, product.id))) })] }))] }) }));
}
// Composants utilitaires
function StatCard({ label, value, icon }) {
    return (_jsx("div", { className: "bg-white rounded-xl shadow-sm border border-gray-200 p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-gray-600 mb-1", children: label }), _jsx("p", { className: "text-3xl font-bold text-gray-900", children: value })] }), _jsx("div", { className: "bg-gray-100 p-3 rounded-full", children: icon })] }) }));
}
function SectionHeader({ title }) {
    return (_jsx("div", { className: "p-6 border-b border-gray-200", children: _jsx("h2", { className: "text-xl font-semibold text-gray-900", children: title }) }));
}
