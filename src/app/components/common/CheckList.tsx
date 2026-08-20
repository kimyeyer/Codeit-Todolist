import { InputHTMLAttributes, Ref } from "react";
import Checkbox from "../icons/Checkbox";

interface propsInterface {
    isChecked?: boolean;
    text?: string;
    checkboxRef?: Ref<HTMLInputElement>;
    checkboxProps?: InputHTMLAttributes<HTMLInputElement>;
}

export default function CheckList({ isChecked = false, text = '', checkboxRef, checkboxProps }: propsInterface) {
    return (
        <div
            className={`h-[50px] border-solid border-[2px] border-slate-900 rounded-3xl p-[9px] flex justify-start items-center gap-4 
                ${isChecked ? "bg-violet-100" : ""}`}

        >
            <Checkbox
                isChecked={isChecked}
                ref={checkboxRef}
                onClick={(e) => {
                    e.stopPropagation();
                }}
                {...checkboxProps}
            />
            <span className={`text-[16px] leading-[18px] ${isChecked ? "line-through" : ""}`}>
                {text}
            </span>
        </div>
    );
}