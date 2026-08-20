import Link from "next/link";

export default function Gnb() {
  return (
    <header
      className="
        fixed 
        top-0
        left-0
        w-full
        h-[60px]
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