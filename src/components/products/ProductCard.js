import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Eye } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
// Fonction pour convertir le prix en FCFA
const formatFCFA = (price) => Math.round(price * 655.957).toLocaleString('fr-FR') + ' FCFA';
export function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
    };
    return (_jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group", children: [_jsxs("div", { className: "relative overflow-hidden", children: [_jsx("img", { src: product.image, alt: product.name, className: "w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" }), _jsx("div", { className: "absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300" }), _jsxs("div", { className: "absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300", children: [_jsx(Link, { to: `/products/${product.id}`, className: "p-2 bg-white rounded-full shadow-md hover:bg-blue-50 transition-colors", children: _jsx(Eye, { className: "h-4 w-4 text-gray-600" }) }), user && (_jsx("button", { onClick: handleAddToCart, className: "p-2 bg-white rounded-full shadow-md hover:bg-green-50 transition-colors", children: _jsx(ShoppingCart, { className: "h-4 w-4 text-gray-600" }) }))] }), product.stock < 10 && (_jsx("div", { className: "absolute top-3 left-3", children: _jsx("span", { className: "bg-red-500 text-white text-xs px-2 py-1 rounded-full", children: "Stock limit\u00E9" }) }))] }), _jsxs("div", { className: "p-4", children: [_jsx("div", { className: "mb-2", children: _jsx("span", { className: "text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full", children: product.category }) }), _jsx(Link, { to: `/products/${product.id}`, className: "block", children: _jsx("h3", { className: "text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors line-clamp-2", children: product.name }) }), _jsx("p", { className: "text-gray-600 text-sm mb-3 line-clamp-2", children: product.description }), _jsxs("div", { className: "flex items-center space-x-1 mb-3", children: [_jsx("div", { className: "flex items-center", children: [...Array(5)].map((_, i) => (_jsx(Star, { className: `h-4 w-4 ${i < Math.floor(product.rating)
                                        ? 'text-yellow-400 fill-current'
                                        : 'text-gray-300'}` }, i))) }), _jsxs("span", { className: "text-sm text-gray-600", children: [product.rating, " (", product.reviews, " avis)"] })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex flex-col", children: [_jsx("span", { className: "text-2xl font-bold text-gray-900", children: formatFCFA(product.price) }), _jsxs("span", { className: "text-sm text-gray-500", children: ["Stock : ", product.stock] })] }), user && (_jsxs("button", { onClick: handleAddToCart, className: "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2", children: [_jsx(ShoppingCart, { className: "h-4 w-4" }), _jsx("span", { className: "hidden sm:inline", children: "Ajouter au panier" })] }))] })] })] }));
}
