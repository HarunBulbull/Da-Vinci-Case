import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { BiSolidChevronUp } from "react-icons/bi";
import './Header.css';

const AnimatedText = ({ text, className }: { text: string; className: string }) => {
    return (
        <span className={`animated-text ${className}`}>
            {text.split('').map((char, index) => (
                <span 
                    key={index} 
                    className="animated-char" 
                    style={{ '--delay': `${index * 0.02}s` } as React.CSSProperties}
                >
                    {char === ' ' ?
                    <>
                        <span className="char-original">&nbsp;</span>
                        <span className="char-hover">&nbsp;</span>
                    </>
                    :
                    <>
                        <span className="char-original">{char}</span>
                        <span className="char-hover">{char}</span>
                    </>
                    }
                </span>
            ))}
        </span>
    );
};

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        window.addEventListener('scroll', () => {
            setScrolled(window.scrollY > 100);
        });
    }, []);

    const navItems = [
        {
            name: 'Kullanıcılar',
            path: '/users'
        },
        {
            name: 'Paylaşımlar',
            path: '/posts'
        }
    ];

    return (
        <header className={`fixed z-999 backdrop-blur-sm bg-black/50 top-0 left-0 w-full flex items-center justify-center transition-all duration-300 ${scrolled ? 'h-[70px]' : 'h-[90px]'}`}>
            <div className="container flex items-center justify-between">
                <Link to="/">
                    <img src="/logo.png" alt="Logo" className={`transition-all opacity-50 hover:opacity-100 cursor-pointer duration-300 ${scrolled ? 'h-[45px]' : 'h-[60px]'}`} />
                </Link>
                <div className="flex items-center gap-4">
                    {navItems.map((item, index) => (
                        <Link 
                            key={index}
                            to={item.path} 
                            className="
                                nav-link-animated relative
                                text-gray-700 font-medium text-lg transition-colors duration-300 group md:text-base text-sm"
                        >
                            <AnimatedText text={item.name} className="nav-text" />
                            <BiSolidChevronUp className="w-6 h-6 transition-all duration-300 absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/1 text-blue-500 opacity-0 group-hover:opacity-100 group-hover:translate-y-1/2" />
                        </Link>
                    ))}
                </div>
            </div>
        </header>
    );
};

export default Header;
