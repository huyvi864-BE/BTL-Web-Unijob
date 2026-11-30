import { useState } from "react";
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
