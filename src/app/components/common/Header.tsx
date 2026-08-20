export default function Header() {
    return (
        <header className="w-full border-b border-slate-200">
            <div className="mx-auto w-full max-w-[1024px] py-2">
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
            </div>
        </header>
    );
}