import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useMemo } from 'react';
import { ProductCard } from '../components/products/ProductCard';
import { ProductFilters } from '../components/products/ProductFilters';
import { mockProducts } from '../data/mockData';
export function Products() {
    const [selectedCategory, setSelectedCategory] = useState('');
    const [priceRange, setPriceRange] = useState([0, 3000]);
    const [sortBy, setSortBy] = useState('name');
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);
    const categories = useMemo(() => {
        return Array.from(new Set(mockProducts.map(product => product.category)));
    }, []);
    const filteredAndSortedProducts = useMemo(() => {
        let filtered = mockProducts.filter(product => {
            const categoryMatch = !selectedCategory || product.category === selectedCategory;
            const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
            return categoryMatch && priceMatch;
        });
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'rating':
                    return b.rating - a.rating;
                case 'reviews':
                    return b.reviews - a.reviews;
                default:
                    return a.name.localeCompare(b.name);
            }
        });
        return filtered;
    }, [selectedCategory, priceRange, sortBy]);
    return (_jsx("div", { className: "min-h-screen bg-gray-50 py-8", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "mb-8", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 mb-2", children: "Nos Produits" }), _jsx("p", { className: "text-gray-600", children: "D\u00E9couvrez notre large gamme de produits de qualit\u00E9" })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-8", children: [_jsx("div", { className: "lg:col-span-1", children: _jsx(ProductFilters, { categories: categories, selectedCategory: selectedCategory, onCategoryChange: setSelectedCategory, priceRange: priceRange, onPriceRangeChange: setPriceRange, sortBy: sortBy, onSortChange: setSortBy, isOpen: isFiltersOpen, onToggle: () => setIsFiltersOpen(!isFiltersOpen) }) }), _jsxs("div", { className: "lg:col-span-3", children: [_jsxs("div", { className: "mb-6 flex items-center justify-between", children: [_jsxs("p", { className: "text-gray-600", children: [filteredAndSortedProducts.length, " produit(s) trouv\u00E9(s)"] }), _jsx("div", { className: "lg:hidden", children: _jsxs("select", { value: sortBy, onChange: (e) => setSortBy(e.target.value), className: "border border-gray-300 rounded-lg px-3 py-2 text-sm", children: [_jsx("option", { value: "name", children: "Nom" }), _jsx("option", { value: "price-asc", children: "Prix croissant" }), _jsx("option", { value: "price-desc", children: "Prix d\u00E9croissant" }), _jsx("option", { value: "rating", children: "Note" }), _jsx("option", { value: "reviews", children: "Nombre d'avis" })] }) })] }), filteredAndSortedProducts.length === 0 ? (_jsx("div", { className: "text-center py-12", children: _jsx("p", { className: "text-gray-500 text-lg", children: "Aucun produit ne correspond \u00E0 vos crit\u00E8res" }) })) : (_jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6", children: filteredAndSortedProducts.map(product => (_jsx(ProductCard, { product: product }, product.id))) }))] })] })] }) }));
}
