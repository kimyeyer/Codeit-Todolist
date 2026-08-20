
import { InputHTMLAttributes, Ref } from "react";

export interface propsInterface extends InputHTMLAttributes<HTMLInputElement> {
    mode?: 'add' | 'edit'
    onEventChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    ref?: Ref<HTMLInputElement>
}

export default function UploadButton({ mode, onEventChange, ref, ...props }: propsInterface) {
    return (
        <label
            className={`w-16 h-16 cursor-pointer block bg-no-repeat bg-center bg-cover ${mode === 'add' ? 'bg-[url(/images/plus.svg)]' : 'bg-[url(/images/edit.svg)]'} ${props.className}`}
        >
            <input
                ref={ref}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                    onEventChange?.(e);
                }}
                {...props}
            />
        </label>
    )
}
