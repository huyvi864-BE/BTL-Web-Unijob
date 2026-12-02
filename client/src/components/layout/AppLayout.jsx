import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import { useAuth } from "../../context/useAuth.js";
import GuestLayout from "./guest/Layout.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Sidebar from "./Sidebar.jsx";
import { shell } from "./styles.js";

export default function AppLayout() {
  const [expanded, setExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const mobileViewport = window.matchMedia("(max-width: 760.01px)");
    if (!mobileViewport.matches) return;

    const body = document.body;
    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
    };
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    Object.assign(body.style, {
      position: "fixed",
      top: `-${scrollY}px`,
      left: `-${scrollX}px`,
      right: "0",
      width: "100%",
    });

    function closeOnDesktop(event) {
      if (!event.matches) setMobileOpen(false);
    }

    mobileViewport.addEventListener("change", closeOnDesktop);
    return () => {
      mobileViewport.removeEventListener("change", closeOnDesktop);
      Object.assign(body.style, previousStyles);
      window.scrollTo(scrollX, scrollY);
    };
  }, [mobileOpen]);

  return (
    <div
      className={[
        shell.workspace,
        expanded ? shell.expanded : "",
        mobileOpen ? shell.mobileOpen : "",
      ].join(" ")}
    >
      {mobileOpen && (
        <button
          className={shell.scrim}
          type="button"
          aria-label="Đóng thanh điều hướng"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <Sidebar
        expanded={expanded}
        mobileOpen={mobileOpen}
        onExpandedChange={setExpanded}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className={shell.canvas}>
        <div className={shell.content}>
          <Header
            mobileOpen={mobileOpen}
            onOpenNavigation={() => setMobileOpen(true)}
          />
          <main id="main-content" className="min-w-0">
            <Outlet />
          </main>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export function SiteLayout() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="grid min-h-svh place-items-center bg-white px-6 text-sm text-[#52615a]"
        role="status"
        aria-live="polite"
      >
        Đang khôi phục phiên đăng nhập…
      </div>
    );
  }

  return user ? <AppLayout /> : <GuestLayout />;
}
