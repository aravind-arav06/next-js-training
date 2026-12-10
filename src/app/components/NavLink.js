"use client";
import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function ActiveLink({ href, children }) {
  const path = usePathname();
  const isActive = path?.startsWith(href);

  return (
    <Link className={isActive ? "text-yellow-400" : ""} href={href}>
      {children}
    </Link>
  );
}

const NavLink = ({ href, children }) => {
  return (
    <Suspense fallback={<Link href={href}>{children}</Link>}>
      <ActiveLink href={href}>{children}</ActiveLink>
    </Suspense>
  );
};

export default NavLink;
