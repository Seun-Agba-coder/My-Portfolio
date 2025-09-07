interface NavBarProp {
    menuOpen: boolean;
    setMenuOpen: (open: boolean) => void;
}

export const MobileMenu =({menuOpen, setMenuOpen}: NavBarProp) => {


    return (
        <div className={`fixed top-0 w-full bg-[rgba(10, 10, 10, 0.8)] z-40 flex flex-col items-center
        justify-content transition-all duration-300 ease-in-out
        ${menuOpen ? "h-screen opacity-100 pointer-events-auto" : "h-0 opacity-0 pointer-events-none"}
        `}>
            <button className="absolute top-6 right-6 text-white text-3xl focus:outline-none cursor-pointer" onClick={() => setMenuOpen(false)}>
                &times;
            </button>

             <div className="flex flex-col gap-10 mt-20 text-lg">
                <a href="#Home" className={`text-2xl font-semibold text-white hover:text-white transition-colors my-4 transform transistion-transform duration-300 ${menuOpen ? "opacity-100 translate-y-0": "opacity-0 translate-y-5"}`} onClick={() => setMenuOpen(false)}>Home</a>
                <a href="#About" className={`text-2xl font-semibold text-white my-4 hover:text-white transition-colors transform transistion-transform duration-300 ${menuOpen ? "opacity-100 translate-y-0": "opacity-0 translate-y-5"}`}>About</a>
                <a href="#Projects" className={`text-2xl font-semibold text-white my-4 hover:text-white transition-colors transform transistion-transform duration-300 ${menuOpen ? "opacity-100 translate-y-0": "opacity-0 translate-y-5"}`} onClick={() => setMenuOpen(false)}>Projects</a>
                <a href="#Contacts" className={`text-2xl font-semibold text-white my-4 hover:text-white transition-colors transform transistion-transform duration-300 ${menuOpen ? "opacity-100 translate-y-0": "opacity-0 translate-y-5"}`} onClick={() => setMenuOpen(false)}>contact</a>
             </div>
        </div>

    )
}