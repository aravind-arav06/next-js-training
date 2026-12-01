"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ href, children }) => {
  const path = usePathname();
  const isActive = path.startsWith(href);
  return (
    <Link className={isActive ? "text-yellow-400" : ""} href={href}>
      {children}{" "}
    </Link>
  );
};

export default NavLink;
