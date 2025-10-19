interface Props extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input(props) {
    return (
        <>
         <input
            className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
            {...props} />
        </>
    );
}

export default Input;