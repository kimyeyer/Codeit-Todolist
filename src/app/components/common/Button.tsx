import { ButtonHTMLAttributes, ReactNode } from "react";
import Plus from "../icons/Plus";
import Delete from "../icons/Delete";
import Check from "../icons/Check";

/** 버튼 컴포넌트의 스타일 변형 타입 */
export type ButtonVariant = "primary" | "secondary" | "danger" | "success";

/**
 * Button 컴포넌트의 Props 인터페이스입니다.
 * HTML button 요소의 기본 속성을 모두 확장합니다.
 */
export interface propsInterface extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** 버튼 스타일 종류 (primary, secondary, danger, success) */
    variant?: ButtonVariant;
    /** 버튼 내부에 표시할 아이콘 종류 (plus, delete, check 등 또는 React 노드) */
    icon?: "plus" | "delete" | "check" | ReactNode;
    /** 버튼 텍스트 (텍스트는 모바일 뷰에서는 숨겨지고 데스크톱 뷰에서만 노출됨) */
    text?: string;
}

/**
 * 다양한 스타일과 아이콘을 지원하는 공통 버튼 컴포넌트입니다.
 * 테두리와 그림자 효과(Neubrutalism 스타일)가 적용되어 있습니다.
 * 
 * @param {propsInterface} props - 버튼 컴포넌트에 넘겨줄 속성들
 */
export default function Button({
    children,
    variant = "primary",
    icon,
    text = '',
    className = "",
    ...props
}: propsInterface) {
    /** 지정된 아이콘 키워드에 따라 적합한 SVG 아이콘 컴포넌트를 반환하는 헬퍼 함수 */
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
        "flex items-center justify-center gap-1 h-14 w-14 md:w-[168px] rounded-full border-2 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] disabled:pointer-events-none cursor-pointer";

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
