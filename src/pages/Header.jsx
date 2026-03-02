import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const navStyle =
        "text-gray-600 hover:text-blue-600 font-medium transition duration-200";

    const activeStyle =
        "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1";

    return (
        <header className="bg-white border-b shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo + Product Name */}
                <div className="flex items-center space-x-4">
                    <Link to="/" className="text-xl font-bold text-blue-600">
                        Campaign Analytics
                    </Link>

                    {/* Assignment Badge */}
                    <span className="hidden md:inline-block bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                        Click Statistics Assignment
                    </span>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                            isActive ? activeStyle : navStyle
                        }
                    >
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/campaigns"
                        className={({ isActive }) =>
                            isActive ? activeStyle : navStyle
                        }
                    >
                        Campaigns
                    </NavLink>

                    <NavLink
                        to="/subscribers"
                        className={({ isActive }) =>
                            isActive ? activeStyle : navStyle
                        }
                    >
                        Subscribers
                    </NavLink>

                    <NavLink
                        to="/analytics"
                        className={({ isActive }) =>
                            isActive ? activeStyle : navStyle
                        }
                    >
                        Click Analytics
                    </NavLink>
                </nav>

                {/* Right Section */}
                <div className="hidden md:flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                        Environment: <span className="text-green-600 font-medium">Development</span>
                    </span>

                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">
                        Logout
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-gray-700"
                >
                    {isOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t px-6 py-4 space-y-4">
                    <NavLink to="/dashboard" className="block text-gray-700">Dashboard</NavLink>
                    <NavLink to="/campaigns" className="block text-gray-700">Campaigns</NavLink>
                    <NavLink to="/subscribers" className="block text-gray-700">Subscribers</NavLink>
                    <NavLink to="/analytics" className="block text-gray-700">Click Analytics</NavLink>
                    <hr />
                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
                        Logout
                    </button>
                </div>
            )}
        </header>
    );
}

export default Header;