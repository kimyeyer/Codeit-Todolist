import { useState } from "react"

/**
 * SearchBar 컴포넌트의 Props 인터페이스입니다.
 */
interface propsInterface {
    onSearch: (text: string) => void
    text?: string
}

/**
 * 할 일을 추가하거나 검색할 때 텍스트를 입력받는 공통 검색창 컴포넌트입니다.
 * 테두리 없이 배경 이미지(액자 스타일)와 입력 필드로 구성되어 있습니다.
 * 
 * @param {propsInterface} props - 검색창 컴포넌트에 넘겨줄 속성들
 */
export default function SearchBar({ onSearch, text = '' }: propsInterface) {
    return (
        <div
            className="w-full max-w-[1000px] h-[56px] bg-[url('/images/search.svg')] bg-[length:100%_100%] bg-center bg-no-repeat"
        >

            <input
                type="search"
                placeholder="할 일을 입력해주세요"
                className="h-full w-full bg-transparent px-[24px] py-[9px] text-[16px] leading-[18px] text-slate-900 outline-none placeholder:text-slate-500 [&::-webkit-search-cancel-button]:hidden"
                onChange={e => onSearch(e.target.value)}
                value={text} />
        </div>
    )
}   