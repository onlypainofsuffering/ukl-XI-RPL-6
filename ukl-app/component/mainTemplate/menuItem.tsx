// Import Link untuk navigasi Next.js
import Link from "next/link";

interface MenuItemProps {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

export default function MenuItem({ label, href, icon }: MenuItemProps) {
  return (
    <Link
      href={href}
      className="
        flex items-center gap-3 px-2 py-4 rounded-lg
        text-gray-50 hover:bg-[#18497e]
        transition-colors duration-300
      "
    >
      {/* ICON (opsional) */}
      {icon}

      {/* LABEL MENU */}
      <span>{label}</span>
    </Link>
  );
}
