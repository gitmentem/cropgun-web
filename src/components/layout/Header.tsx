import { useState } from 'react';
import { MdMenu, MdClose } from 'react-icons/md';
import { Button } from '../common/Button';

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <img
                            src="/images/logo.png"
                            alt="CropGun"
                            className="h-14 w-auto"
                        />
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8 items-center">
                        <a href="#" className="text-gray-600 hover:text-brand-blue font-medium transition-colors">Features</a>
                        <a href="#" className="text-gray-600 hover:text-brand-blue font-medium transition-colors">Operations</a>
                        <a href="#" className="text-gray-600 hover:text-brand-blue font-medium transition-colors">Pricing</a>
                    </nav>

                    {/* CTA */}
                    <div className="hidden md:flex items-center space-x-4">
                        <a href="#" className="text-brand-blue font-semibold hover:text-brand-blue/80">Log in</a>
                        <Button variant="secondary" size="sm">Get Started</Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={toggleMenu} className="text-gray-600 hover:text-brand-blue">
                            {isMenuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-gray-100">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Features</a>
                        <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Operations</a>
                        <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Pricing</a>
                        <a href="#" className="block px-3 py-2 text-base font-medium text-brand-blue hover:bg-gray-50 rounded-md">Log in</a>
                        <div className="pt-4">
                            <Button fullWidth variant="secondary">Get Early Access</Button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};
