import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
export function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            const success = await login(email, password);
            if (success) {
                navigate('/');
            }
            else {
                setError('Email ou mot de passe incorrect');
            }
        }
        catch (err) {
            setError('Une erreur est survenue lors de la connexion');
        }
        finally {
            setIsLoading(false);
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8", children: _jsx("div", { className: "max-w-md w-full", children: _jsxs("div", { className: "bg-white rounded-2xl shadow-lg border border-gray-200 p-8", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsx("h2", { className: "text-3xl font-bold text-gray-900 mb-2", children: "Connexion" }), _jsx("p", { className: "text-gray-600", children: "Connectez-vous \u00E0 votre compte ShopHub" })] }), _jsxs("div", { className: "mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg", children: [_jsx("p", { className: "text-blue-800 font-medium mb-2", children: "Comptes de d\u00E9monstration :" }), _jsxs("div", { className: "text-sm text-blue-700", children: [_jsxs("p", { children: [_jsx("strong", { children: "Admin:" }), " admin@shop.com / admin123"] }), _jsxs("p", { children: [_jsx("strong", { children: "Client:" }), " john@example.com / user123"] })] })] }), error && (_jsx("div", { className: "mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm", children: error })), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "email", className: "block text-sm font-medium text-gray-700 mb-2", children: "Adresse email" }), _jsxs("div", { className: "relative", children: [_jsx(Mail, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" }), _jsx("input", { id: "email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true, className: "w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent", placeholder: "votre@email.com" })] })] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "password", className: "block text-sm font-medium text-gray-700 mb-2", children: "Mot de passe" }), _jsxs("div", { className: "relative", children: [_jsx(Lock, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" }), _jsx("input", { id: "password", type: showPassword ? 'text' : 'password', value: password, onChange: (e) => setPassword(e.target.value), required: true, className: "w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent", placeholder: "Votre mot de passe" }), _jsx("button", { type: "button", onClick: () => setShowPassword(!showPassword), className: "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600", children: showPassword ? _jsx(EyeOff, { className: "h-5 w-5" }) : _jsx(Eye, { className: "h-5 w-5" }) })] })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "checkbox", className: "h-4 w-4 text-blue-600 rounded border-gray-300" }), _jsx("span", { className: "ml-2 text-sm text-gray-600", children: "Se souvenir de moi" })] }), _jsx(Link, { to: "/forgot-password", className: "text-sm text-blue-600 hover:text-blue-700", children: "Mot de passe oubli\u00E9 ?" })] }), _jsx("button", { type: "submit", disabled: isLoading, className: "w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed", children: isLoading ? 'Connexion en cours...' : 'Se connecter' })] }), _jsxs("div", { className: "mt-6 text-center", children: [_jsx("span", { className: "text-gray-600", children: "Pas encore de compte ? " }), _jsx(Link, { to: "/register", className: "text-blue-600 hover:text-blue-700 font-medium", children: "Cr\u00E9er un compte" })] })] }) }) }));
}
