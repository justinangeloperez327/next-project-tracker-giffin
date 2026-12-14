"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Shapes,
  Settings,
  UserRound,
} from "lucide-react";
const links = [
  { href: "/dashboard", name: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", name: "Projects", icon: FolderKanban },
  { href: "/categories", name: "Categories", icon: Shapes },
  { href: "/settings", name: "Settings", icon: Settings },
  { href: "/profile", name: "Profile", icon: UserRound },
];
export function WorkspaceNav() {
  const path = usePathname();
  return (
    <nav
      aria-label="Workspace navigation"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 gap-1 border-t bg-[var(--sidebar)] px-2 pt-1 pb-[max(4px,env(safe-area-inset-bottom))] md:static md:flex md:flex-col md:gap-0.5 md:border-t-0 md:bg-transparent md:p-0"
    >
      <p className="hidden md:block px-2.5 pb-2 text-[11px] font-medium uppercase tracking-[.06em] muted">
        Workspace
      </p>
      {links.map(({ href, name, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={
            path === href || path.startsWith(href + "/") ? "page" : undefined
          }
          className="nav-link"
        >
          <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
          {name}
        </Link>
      ))}
    </nav>
  );
}
