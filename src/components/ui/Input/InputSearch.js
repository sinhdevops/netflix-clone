import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IoSearchOutline } from 'react-icons/io5';
import { Controller, useFormContext } from 'react-hook-form';
const InputSearch = ({ name, ...passProps }) => {
    const { control } = useFormContext();
    return (_jsx(Controller, { control: control, name: name, render: ({ field }) => (_jsxs("div", { className: 'relative hidden md:inline-flex', children: [_jsx("input", { ...field, ...passProps, type: 'text', className: 'bg-[#333333] px-4 py-2 rounded-full min-w-72 pr-10 outline-none', placeholder: 'Search...' }), _jsx(IoSearchOutline, { className: 'absolute top-2 right-4 w-5 h-5' })] })) }));
};
export default InputSearch;
//# sourceMappingURL=InputSearch.js.map