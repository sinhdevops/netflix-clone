import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import InputValidation from '@/components/ui/Input/InputValidation';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { useLogin } from '../apis/login.api';
const SignIn = () => {
    const navigate = useNavigate();
    const { mutate, isLoading } = useLogin();
    const methods = useForm({ defaultValues: { username: '', password: '' } });
    const { handleSubmit } = methods;
    const submitHandler = handleSubmit(async (values) => {
        mutate(values, {
            onSuccess: ({ message }) => {
                toast.success(message);
            }
        });
    });
    return (_jsx("div", { className: 'min-h-screen bg-cover bg-center bg-no-repeat px-4 md:px-8 py-5', style: {
            backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/background_banner.jpg')"
        }, children: _jsxs("div", { className: 'max-w-[450px] w-full bg-black bg-opacity-75 rounded px-8 py-14 mx-auto mt-8', children: [_jsx("h1", { className: 'text-3xl font-medium text-white mb-7', children: "Sign In" }), _jsx(FormProvider, { ...methods, children: _jsxs("form", { onSubmit: submitHandler, className: 'flex flex-col space-y-4', children: [_jsx(InputValidation, { placeholder: 'Username', name: 'username', id: 'username' }), _jsx(InputValidation, { placeholder: 'Password', name: 'password', id: 'password', type: 'password' }), _jsx("button", { type: 'submit', disabled: isLoading, className: 'w-full bg-[#e50914] text-white py-2 rounded text-base hover:opacity-90 cursor-pointer', children: "Sign In" })] }) }), _jsx("div", { className: 'mt-10 text-[#737373] text-sm', children: _jsxs("p", { children: ["New to Netflix?", ' ', _jsx("span", { onClick: () => navigate('/signup'), className: 'text-white font-medium cursor-pointer ml-2 hover:underline', children: "Sign Up Now" })] }) })] }) }));
};
export default SignIn;
//# sourceMappingURL=LoginPage.js.map