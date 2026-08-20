import { InputHTMLAttributes, Ref } from "react";
import Checkbox from "../icons/Checkbox";

interface propsInterface extends InputHTMLAttributes<HTMLInputElement> {
    // 인풋-text용
    textRef?: Ref<HTMLInputElement>;
    textProps?: InputHTMLAttributes<HTMLInputElement>;
    // 인풋-checkbox용
    checkboxRef?: Ref<HTMLInputElement>;
    checkboxProps?: InputHTMLAttributes<HTMLInputElement>;

    isChecked?: boolean;
}

export default function CheckListDetail({ textRef, textProps, checkboxRef, checkboxProps, isChecked = false }: propsInterface) {
    return (
        <div
            className={`h-[64px] border-solid border-2 border-slate-900 rounded-3xl p-[9px] flex justify-center items-center gap-4 
                ${isChecked ? "bg-violet-100" : ""}`}
        >
            <Checkbox
                isChecked={isChecked}
                ref={checkboxRef}
                {...checkboxProps}
            />
            <input
                ref={textRef}
                type="text"
                className={`text-[20px] leading-[23px] underline outline-none`}
                {...textProps}
            />
        </div>
    )
}