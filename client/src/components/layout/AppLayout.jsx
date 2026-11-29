import { useState } from "react";
import { Outlet } from "react-router";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Sidebar from "./Sidebar.jsx";
import { shell } from "./layout.styles.js";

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
