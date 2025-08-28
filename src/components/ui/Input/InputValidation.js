import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Controller, useFormContext } from 'react-hook-form';
const InputValidation = ({ name, type = 'text', ...passProps }) => {
    const { control, formState: { errors } } = useFormContext();
    return (_jsx(Controller, { control: control, name: name, render: ({ field }) => (_jsxs(_Fragment, { children: [_jsx("input", { type: type, className: 'w-full h-[50px] bg-[#333] text-white rouded px-5 text-base', ...passProps, ...field }), errors[name] && (_jsx("p", { className: 'text-red-500 mt-1', children: errors[name].message }))] })) }));
};
export default InputValidation;
//# sourceMappingURL=InputValidation.js.map