import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IoSettingsOutline, IoHelpCircleOutline, IoLogOutOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';
import { useAuthStoreActions, useGetUser } from '@/store/auth.store';
import { useState } from 'react';
import { toast } from 'react-toastify';
import IMAGES from '@/assets/images';
import { FormProvider, useForm } from 'react-hook-form';
import InputSearch from '@/components/ui/Input/InputSearch';
const Navbar = () => {
    const user = useGetUser();
    const { logout } = useAuthStoreActions();
    const [showMenu, setShowMenu] = useState(false);
    console.log('User:', Object.keys(user).length);
    const handleLogout = async () => {
        const { message } = await logout();
        toast.success(message);
        setShowMenu(false);
    };
    const methods = useForm({ defaultValues: { search: '' } });
    const { handleSubmit } = methods;
    const submitHandler = handleSubmit((values) => {
        console.log('Search submitted:', values.search);
    });
    return (_jsxs("nav", { className: 'bg-black text-gray-200 flex justify-between items-center p-4 h-20 text-sm md:text-[15px] font-medium text-nowrap', children: [_jsx(Link, { to: '/', children: _jsx("img", { src: IMAGES.logo, alt: 'Logo', className: 'w-24 cursor-pointer brightness-125' }) }), _jsxs("ul", { className: 'hidden xl:flex space-x-6', children: [_jsx("li", { className: 'cursor-pointer hover:text-[#e50914]', children: "Home" }), _jsx("li", { className: 'cursor-pointer hover:text-[#e50914]', children: "Tv Shows" }), _jsx("li", { className: 'cursor-pointer hover:text-[#e50914]', children: "Movies" }), _jsx("li", { className: 'cursor-pointer hover:text-[#e50914]', children: "Anime" }), _jsx("li", { className: 'cursor-pointer hover:text-[#e50914]', children: "Games" }), _jsx("li", { className: 'cursor-pointer hover:text-[#e50914]', children: "New & Popular" }), _jsx("li", { className: 'cursor-pointer hover:text-[#e50914]', children: "Upcoming" })] }), _jsxs("div", { className: 'flex items-center space-x-4 relative', children: [_jsx(FormProvider, { ...methods, children: _jsx("form", { action: '', onSubmit: submitHandler, children: _jsx(InputSearch, { name: 'search', id: 'search' }) }) }), _jsx(Link, { to: user ? 'ai-recommendations' : 'signin', children: _jsx("button", { className: 'bg-[#e50914] px-5 py-2 text-white cursor-pointer', children: "Get AI Movie Picks" }) }), !user.username ? (_jsx(Link, { to: '/signin', children: _jsx("button", { className: 'border border-[#333333] py-2 px-4 cursor-pointer', children: "Sign In" }) })) : (_jsxs("div", { className: 'text-white', children: [_jsx("img", { src: IMAGES.avatar, alt: '', className: 'w-10 h-10 rounded-full border-2 border-[#e50914] cursor-pointer', onClick: () => setShowMenu(!showMenu) }), showMenu && (_jsxs("div", { className: 'absolute right-0 mt-2 w-64 bg-[#232323] bg-opacity-95 rounded-lg z-50 shadow-lg py-4 px-3 flex flex-col gap-2 border border-[#333333]', children: [_jsxs("div", { className: 'flex flex-col items-center mb-2', children: [_jsx("span", { className: 'text-white font-semibold text-base', children: user.username }), _jsx("span", { className: 'text-xs text-gray-400', children: user.email })] }), _jsxs("button", { className: 'flex items-center px-4 py-3 rounded-lg text-white bg-[#181818] hover:bg-[#1d1c1c] gap-3 cursor-pointer', children: [_jsx(IoHelpCircleOutline, { className: 'w-5 h-5' }), "Help Center"] }), _jsxs("button", { className: 'flex items-center px-4 py-3 rounded-lg text-white bg-[#181818] hover:bg-[#1d1c1c] gap-3 cursor-pointer', children: [_jsx(IoSettingsOutline, { className: 'w-5 h-5' }), "Settings"] }), _jsxs("button", { onClick: handleLogout, className: 'flex items-center px-4 py-3 rounded-lg text-white bg-[#181818] hover:bg-[#1d1c1c] gap-3 cursor-pointer', children: [_jsx(IoLogOutOutline, { className: 'w-5 h-5' }), "Log Out"] })] }))] }))] })] }));
};
export default Navbar;
//# sourceMappingURL=Navbar.js.map