"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ECOSYSTEM_ITEMS, MAIN_FEATURES } from "../../lib/menu-data";
import { MenuItem } from "./MenuItem";

interface MegaMenuProps {
    isOpen: boolean;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="fixed left-0 right-0 top-20 bg-white border-t border-gray-100 shadow-xl z-50 w-full"
                >
                    <div className="max-w-7xl mx-auto px-6 py-8">
                        <div className="flex gap-12">
                            <div className="w-1/4 flex-shrink-0">
                                <h2 className="text-sm font-semibold text-gray-500 mb-6 uppercase tracking-wider">
                                    Ecosystem
                                </h2>
                                <div className="space-y-4">
                                    {ECOSYSTEM_ITEMS.map((item) => (
                                        <MenuItem key={item.title} item={item} />
                                    ))}
                                </div>
                            </div>

                            <div className="flex-1">
                                <h2 className="text-sm font-semibold text-gray-500 mb-6 uppercase tracking-wider">
                                    Main Features
                                </h2>
                                <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                                    {MAIN_FEATURES.map((item) => (
                                        <MenuItem key={item.title} item={item} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 border-t border-gray-100 py-4">
                        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6 text-sm font-medium text-gray-600">
                            <a href="#" className="hover:text-purple-600 transition-colors">View Demo</a>
                            <span className="text-gray-300">|</span>
                            <a href="#" className="hover:text-purple-600 transition-colors">Contact Sales</a>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
