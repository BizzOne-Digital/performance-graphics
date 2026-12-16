"use client";
import { CircleUser, ExternalLink, FileText, Images, Inbox, LayoutDashboard, LogOut, Menu, Settings, Star, Wrench, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logout } from "@/lib/actions/auth";
import { cn } from "@/utils/cn";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { href: "/admin/pages", label: "Pages", icon: FileText },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/profile", label: "Profile", icon: CircleUser },
];

export function Sidebar({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const item = "flex min-h-11 w-full items-center gap-3 rounded-md px-3 font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white";
  return (
    <aside className="on-dark z-30 bg-ink text-white max-lg:sticky max-lg:top-0 lg:fixed lg:inset-y-0 lg:w-60 lg:overflow-y-auto">
      <div className="flex h-16 items-center justify-between px-4 lg:h-20 lg:px-6">
        <Link href="/admin/dashboard" aria-label="Dashboard"><Image src="/logo-mark-light.svg" alt="PG INK" width={134} height={28} loading="eager" className="h-7 w-auto" /></Link>
        <button type="button" aria-expanded={open} aria-controls="admin-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-md hover:bg-white/10 lg:hidden">
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <div id="admin-nav" className={cn("px-3 pb-4 lg:flex lg:min-h-[calc(100dvh-5rem)] lg:flex-col", !open && "max-lg:hidden")}>
        <nav aria-label="Admin">
          <ul className="grid gap-0.5">
            {LINKS.map(({ href, label, icon: Glyph }) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)} aria-current={pathname.startsWith(href) ? "page" : undefined} className={cn(item, "aria-[current=page]:bg-white/12 aria-[current=page]:text-white aria-[current=page]:[&_svg]:text-cyan")}>
                  <Glyph aria-hidden className="size-5" />{label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-4 border-t border-white/15 pt-4 lg:mt-auto">
          <p className="truncate px-3 pb-2 text-sm text-white/70">Signed in as {name}</p>
          <a href="/" target="_blank" rel="noopener" className={item}><ExternalLink aria-hidden className="size-5" />View website</a>
          <form action={logout}><button type="submit" className={item}><LogOut aria-hidden className="size-5" />Sign out</button></form>
        </div>
      </div>
    </aside>
  );
}
