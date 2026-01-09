import React from "react";
import { MenuItem as MenuItemType } from "../../lib/menu-data";

interface MenuItemProps {
    item: MenuItemType;
}

export const MenuItem: React.FC<MenuItemProps> = ({ item }) => {
    const Icon = item.icon;
    return (
        <a
            href="#"
            className="group flex items-start gap-4 p-3 rounded-lg hover:bg-purple-50 transition-colors duration-200"
        >
            <div className="flex-shrink-0 mt-1">
                <Icon className="w-6 h-6 text-purple-600" />
            </div>
            <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-purple-700">
                    {item.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1 leading-snug">
                    {item.description}
                </p>
            </div>
        </a>
    );
};
