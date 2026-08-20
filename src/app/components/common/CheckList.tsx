import { InputHTMLAttributes, Ref } from "react";
import Checkbox from "../icons/Checkbox";

/**
 * CheckList 컴포넌트의 Props 인터페이스입니다.
 */
interface propsInterface {
    isChecked?: boolean;
    text?: string;
    checkboxRef?: Ref<HTMLInputElement>;
    checkboxProps?: InputHTMLAttributes<HTMLInputElement>;
}

/**
 * 메인 페이지 할 일 목록의 개별 항목을 나타내는 컴포넌트입니다.
 * 체크박스와 텍스트를 나열하며, 완료 상태에 따라 스타일(취소선 및 연보라 배경)을 토글합니다.
 * 
 * @param {propsInterface} props - 할 일 항목에 들어갈 프로퍼티
 */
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