import { Ref } from "react";

interface propsInterface extends React.InputHTMLAttributes<HTMLInputElement> {
    isChecked?: boolean;
    ref?: Ref<HTMLInputElement>
}
export default function Checkbox({ ref, isChecked, ...props }: propsInterface) {
    return (
        <input
            ref={ref}
            type="checkbox"
            className={`
                w-8 h-8 appearance-none cursor-pointer
                ${isChecked ? 'bg-[url(/images/checkedbox.svg)]' : 'bg-[url(/images/checkbox.svg)]'} 
                ${props.className}
                `}
            {...props}
        />
    )
}