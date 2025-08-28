interface InputValidationProps {
    name: string;
    id: string;
    type?: string;
    placeholder?: string;
}
declare const InputValidation: ({ name, type, ...passProps }: InputValidationProps) => import("react/jsx-runtime").JSX.Element;
export default InputValidation;
