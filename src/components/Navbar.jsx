import { useState } from "react";
import { navLinks } from "../constants/navLinks"
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";
import savelogo from "../assets/savelogo.jpg"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }
    return (
        <nav className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex justify-between items-center h-20">

                    <a href="#" className="flex items-center gap-2">
                        <img
                            src={savelogo}
                            alt="Save Logo"
                            className="w-9 h-9 md:w-10 md:h-10 object-contain" />
                        <span className="text-2x font-bold text-green-600">
                            SaveSmart</span>
                    </a>

                    <div className="hidden md:flex gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium transition pointer-cursor"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    <div className="md:hidden  relative z-50">
                        <button onClick={toggleMenu} className="text-2xl pr-2 focus:outline-none">
                            {isOpen ? <RiCloseLine size={24} /> : <RiMenu3Line size={24} />}
                        </button>
                    </div>

                    {isOpen && (
                        <div className="absolute top-20 left-0 w-full bg-neutral-50 py-5 px-4 border-b-4 md:hidden">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-gray-700 hover:text-green-600 transition-colors duration-300 pb-8"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    )}

                </div>
            </div>
        </nav>
    )
}
export default Navbar;