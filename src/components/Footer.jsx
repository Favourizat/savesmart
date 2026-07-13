import { FaTwitter, FaInstagram, FaLinkedin, FaLock } from 'react-icons/fa';
import { footerLinks } from '../constants/navLinks';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-500 text-gray-300">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">

                {/* Top Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">

                    {/* Brand Column */}
                    <div className="col-span-2 lg:col-span-1">
                        <h3 className="text-2xl font-bold text-white mb-4">SaveSmart</h3>
                        <p className="text-gray-400 mb-4">
                            Save money automatically. Build wealth effortlessly.
                        </p>

                        {/* Socials */}
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-green-500 transition"><FaTwitter size={20} /></a>
                            <a href="#" className="hover:text-green-500 transition"><FaInstagram size={20} /></a>
                            <a href="#" className="hover:text-green-500 transition"><FaLinkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Link Columns */}
                    {Object.keys(footerLinks).map((category) => (
                        <div key={category}>
                            <h4 className="text-white font-bold mb-4">{category}</h4>
                            <ul className="space-y-3">
                                {footerLinks[category].map((link) => (
                                    <li key={link}>
                                        <a href="#" className="hover:text-green-500 transition">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 pt-8 flex-col md:flex-row justify-between items-center gap-4">

                    {/* Copyright */}
                    <p className="text-gray-500 text-sm">
                        © {currentYear} SaveSmart. All rights reserved.
                    </p>

                    {/* Trust Badge */}
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <FaLock className="text-green-500" />
                        <span>256-bit SSL Encrypted • CBN Licensed</span>
                    </div>
                </div>

            </div>
        </footer>
    )
}

export default Footer;