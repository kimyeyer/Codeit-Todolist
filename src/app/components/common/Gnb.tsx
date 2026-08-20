import Link from "next/link";

/**
 * 애플리케이션 상단에 고정 표시되는 GNB(Global Navigation Bar) 컴포넌트입니다.
 * 로고 클릭 시 메인('/') 페이지로 이동하도록 설정되어 있습니다.
 */
export default function Gnb() {
  return (
    <header
      className="
        sticky  
        top-0
        left-0
        z-50
        w-full
        h-[60px]
        bg-white
        border-b 
        border-slate-200
        py-[10px]
        pl-6 lg:pl-[360px]
      "
    >
      <Link href={`/`}>
        <img
          src="/images/logo-lg.svg"
          alt="로고"
          className="hidden md:block"
        />

        <img
          src="/images/logo-sm.svg"
          alt="로고"
          className="block md:hidden"
        />
      </Link>

    </header>
  );
}