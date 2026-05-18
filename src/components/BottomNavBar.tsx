"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNavBar() {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Gestão",
      icon: "group",
      href: "/gestao",
    },
    {
      label: "Presença",
      icon: "fact_check",
      href: "/",
    },
    {
      label: "Rota",
      icon: "route",
      href: "/rota",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe bg-surface-container-lowest shadow-[0_-4px_12px_rgba(0,27,46,0.08)] rounded-t-xl">
      {navItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center rounded-full px-5 py-1 transition-all duration-150 ease-in-out ${
              isActive
                ? "bg-secondary-container text-on-secondary-container scale-90"
                : "text-on-surface-variant hover:bg-surface-container-high"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {item.icon}
            </span>
            <span className="font-label-sm text-label-sm mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
