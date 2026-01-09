"use client";

import React, { useState } from "react";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { MegaMenu } from "./MegaMenu";

export const Navbar = () => {
    const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-100 z-50">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <a href="#" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center transform rotate-3">
                            <span className="text-white font-bold text-xl">S</span>
                        </div>
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
                            stay
                        </span>
                    </a>
                    <div className="hidden lg:flex items-center gap-6">
                        <div
                            className="relative group"
                            onMouseEnter={() => setIsMegaMenuOpen(true)}
                            onMouseLeave={() => setIsMegaMenuOpen(false)}
                        >
                            <button
                                className={`flex items-center gap-1 text-sm font-medium transition-colors py-8 ${isMegaMenuOpen ? "text-purple-600" : "text-gray-600 hover:text-gray-900"
                                    }`}
                            >
                                Platform
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${isMegaMenuOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>
                            <MegaMenu isOpen={isMegaMenuOpen} />
                        </div>

                        <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                            Solutions
                            <ChevronDown className="w-4 h-4" />
                        </button>
                        <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                            Pricing
                        </a>
                        <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                            Resources
                            <ChevronDown className="w-4 h-4" />
                        </button>
                        <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                            Customers
                        </a>
                    </div>
                </div>
                <div className="hidden lg:flex items-center gap-6">
                    <button className="text-gray-500 hover:text-gray-900">
                        <Globe className="w-5 h-5" />
                    </button>
                    <a href="#" className="text-sm font-semibold text-gray-900 hover:text-purple-600 transition-colors">
                        Book a demo
                    </a>
                    <a
                        href="#"
                        className="text-sm font-semibold text-gray-900 px-4 py-2 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
                    >
                        Log In
                    </a>
                    <a
                        href="#"
                        className="text-sm font-semibold text-white px-5 py-2.5 bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors shadow-sm shadow-purple-200"
                    >
                        Try for free
                    </a>
                </div>
                <button
                    className="lg:hidden p-2 text-gray-600"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t border-gray-100 bg-white p-4 absolute w-full shadow-lg">
                    <div className="flex flex-col gap-4">
                        <a href="#" className="text-gray-600 font-medium">Platform</a>
                        <a href="#" className="text-gray-600 font-medium">Solutions</a>
                        <a href="#" className="text-gray-600 font-medium">Pricing</a>
                        <a href="#" className="text-gray-600 font-medium">Resources</a>
                        <hr />
                        <a href="#" className="bg-purple-600 text-white text-center py-2 rounded-lg font-medium">Try for free</a>
                    </div>
                </div>
            )}
        </nav>
    );
};
