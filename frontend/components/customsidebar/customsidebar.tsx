"use client";
import {
  Book,
  Users,
  Building2,
  ClipboardList,
  ShoppingCart,
  LogOut,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { clearCard } from "@/lib/redux/slices/cardSlice";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./customsidebar.module.css";
// Menu items.
const items = [
  {
    title: "Books",
    url: "/books",
    icon: Book,
  },
  {
    title: "Authors",
    url: "/authors",
    icon: Users,
  },
  {
    title: "Publishers",
    url: "/publishers",
    icon: Building2,
  },
  {
    title: "Orders",
    url: "/orders",
    icon: ClipboardList,
  },
  {
    title: "Card",
    url: "/card",
    icon: ShoppingCart,
  },
];

export function CustomSidebar() {
  const pathname = usePathname();
  const orderLength = useAppSelector((store) => store.card.length);
  const dispatch = useAppDispatch();
  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" })
      .then((res) => {
        if (res.ok) {
          alert("you logged out");
          dispatch(clearCard());
          window.location.href = "/signin";
        } else alert("Logout faild.");
      })
      .catch((err) => {
        alert(err);
      });
  };
  return (
    <Sidebar className={styles.container}>
      <SidebarContent className={styles.contentContainer}>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      className={styles.sidebarMenuBtton}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <Link
                        style={{ width: "100%" }}
                        href={item.url}
                        className="flex items-center gap-2"
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                        {item.title === "Card" && orderLength > 0 && (
                          <span className={styles.orderCounter}>
                            {orderLength}
                          </span>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarMenuButton onClick={handleLogout} className={styles.logoutBtn}>
          <LogOut />
          <p>logout</p>
        </SidebarMenuButton>
      </SidebarContent>
    </Sidebar>
  );
}
