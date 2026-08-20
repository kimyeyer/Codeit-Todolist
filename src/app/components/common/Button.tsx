import { ButtonHTMLAttributes, ReactNode } from "react";
import Plus from "../icons/Plus";
import Delete from "../icons/Delete";
import Check from "../icons/Check";

export type ButtonVariant = "primary" | "secondary" | "danger" | "success";

export interface propsInterface extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    icon?: "plus" | "delete" | "check" | ReactNode;
    text?: string;
}

export default function Button({
    children,
    variant = "primary",
    icon,
    text = '',
    className = "",
    ...props
}: propsInterface) {
    const renderIcon = () => {
        if (!icon) return null;
        if (typeof icon === "string") {
            switch (icon) {
                case "plus":
                    return <Plus className="w-4 h-4" />;
                case "delete":
                    return <Delete className="w-4 h-4" />;
                case "check":
                    return <Check className="w-4 h-4" />;
                default:
                    return null;
            }
        }
        return icon;
    };

    const baseStyles =
        "flex items-center justify-center gap-1 h-14 w-14 md:w-42 rounded-full border-2 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] disabled:pointer-events-none cursor-pointer";

    const variantStyles = {
        primary: "bg-slate-200 text-slate-900",
        secondary: "bg-violet-600 text-white",
        danger: "bg-rose-500 text-white",
        success: "bg-lime-300 text-slate-900",
    };


    return (
        <button
            type="button"
            className={` ${baseStyles} ${variantStyles[variant]} ${className}`}
            {...props}
        >
            {renderIcon()}
            <span className="hidden md:block">{text}</span>
        </button>
    );
}
