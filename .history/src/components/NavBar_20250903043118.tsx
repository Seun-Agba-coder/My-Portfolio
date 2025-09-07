
interface NavBarProp {
    menuOpen: boolean;
    setMenuOpen: (open: boolean) => void;
}

export const NavBar = ({menuOpen, setMenuOpen}: NavBarProp) => {
    return <nav className="fixed top-0 w-full z-40 bg-[rgba(10, 10, 10, 0.8)] backdrop-blur-lg border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
                <a href="#Home">Lasisi 
                    <span className="text-blue-500">.tech</span>
                    </a>
                
             <div className="hidden md:flex items-center gap-4 text-[15px]">
                <a href="#Home" className="text-gray-300 hover:text-white transition-colors">Home</a>
                <a href="#About" className="text-gray-300 hover:text-white transition-colors">About</a>
                <a href="#Projects" className="text-gray-300 hover:text-white transition-colors">Projects</a>
                <a href="#Contacts" className="text-gray-300 hover:text-white transition-colors">contact</a>
             </div>

            <div className="w-h h-5 relative cursor-pointer z-40 md:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open Menu">
                &#9776;

             </div> 

            </div>


        </div>
        
         </nav>
}