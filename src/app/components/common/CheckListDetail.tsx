import { InputHTMLAttributes, Ref } from "react";
import Checkbox from "../icons/Checkbox";

/**
 * CheckListDetail 컴포넌트의 Props 인터페이스입니다.
 * HTML input 요소의 기본 속성을 확장합니다.
 */
interface propsInterface extends InputHTMLAttributes<HTMLInputElement> {
    // 인풋-text용
    textRef?: Ref<HTMLInputElement>;
    textProps?: InputHTMLAttributes<HTMLInputElement>;
    // 인풋-checkbox용
    checkboxRef?: Ref<HTMLInputElement>;
    checkboxProps?: InputHTMLAttributes<HTMLInputElement>;

    isChecked?: boolean;
}

/**
 * 상세 페이지 상단에 렌더링되는 컴포넌트입니다.
 * 할 일의 완료 상태를 체크하는 버튼과 할 일 제목을 입력/수정할 수 있는 텍스트 필드를 포함하고 있습니다.
 * 
 * @param {propsInterface} props - 상세 체크리스트 수정 컴포넌트에 넘겨줄 속성들
 */
export default function CheckListDetail({ textRef, textProps, checkboxRef, checkboxProps, isChecked = false }: propsInterface) {
    return (
        <div
            className={`h-[64px] w-full border-solid border-2 border-slate-900 rounded-3xl p-[9px] flex justify-center items-center gap-4 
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
                className={`text-[20px] leading-[23px] font-bold underline outline-none`}
                {...textProps}
            />
        </div>
    )
}