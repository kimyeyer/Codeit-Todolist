import { useState } from "react"
interface propsInterface {
    onSearch: (text: string) => void
    text?: string
}

export default function SearchBar({ onSearch, text = '' }: propsInterface) {
    return (
        <div
            className="relative w-full max-w-[1000px] h-[56px]"
        >
            <img
                src="/images/search.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 size-full object-fill"
            />

            <input
                type="search"
                placeholder="할 일을 입력해주세요"
                className="relative z-10 size-full bg-transparent px-[24px] py-[9px] text-[16px] leading-[18px] text-slate-900 outline-none placeholder:text-slate-500 [&::-webkit-search-cancel-button]:hidden"
                onChange={e => onSearch(e.target.value)}
                value={text} />
        </div>
    )
}   