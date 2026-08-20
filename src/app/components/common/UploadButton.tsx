import { InputHTMLAttributes, Ref } from "react";

/**
 * UploadButton 컴포넌트의 Props 인터페이스입니다.
 * HTML input 요소의 기본 속성을 확장합니다.
 */
export interface propsInterface extends InputHTMLAttributes<HTMLInputElement> {
    mode?: 'add' | 'edit'
    onEventChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    ref?: Ref<HTMLInputElement>
}

/**
 * 이미지 파일을 업로드하기 위한 숨김 처리된 file input을 트리거하는 버튼 라벨 컴포넌트입니다.
 * mode에 따라 '+' 버튼 이미지 혹은 '연필(수정)' 버튼 이미지를 배경으로 노출합니다.
 * 
 * @param {propsInterface} props - 업로드 버튼에 넘겨줄 속성들
 */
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
