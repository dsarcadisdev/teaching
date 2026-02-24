import { useState } from "react";
import DropDownProduct from "../Components/DropDownProduct";
import { UI_CLASSES } from "../assets/style/theme";

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const navItems = ["Home", "Product", "Contacts"];

  const handleNavClick = (item: string) => {
    if (item === "Product") {
      setActiveMenu(prev => (prev === "Product" ? null : "Product"));
    } else {
      setActiveMenu(null);
    }
  };

  return (
    <nav className="relative"> 
      <ul className="flex flex-row items-center gap-4 h-16">
        {navItems.map((item) => (
          <li
            key={item}
            onClick={() => handleNavClick(item)}
            /* 'relative' sul <li> permette alla dropdown di centrarsi su di esso */
            className={`
              ${UI_CLASSES.interactiveItem} 
              ${activeMenu === item ? UI_CLASSES.active : UI_CLASSES.colors} 
              relative
            `}
          >
            {item}

            {/* La dropdown appare solo sotto "Product" ed è ancorata al <li> */}
            {activeMenu === "Product" && item === "Product" && (
              <div className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 z-[100] w-[90vw] max-w-[800px] animate-in fade-in slide-in-from-top-2 duration-200">
                 <DropDownProduct />
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}