import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import GuestHeader from "./Header.jsx";
import GuestFooter from "./Footer.jsx";

export default function GuestLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return (
    <div className="flex min-h-svh flex-col bg-white text-[#17251e] [font-family:Inter,ui-sans-serif,system-ui,sans-serif] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#108a00] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-[#108a00]">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-lg bg-white p-3 text-sm focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Đi tới nội dung chính
      </a>
      <GuestHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-w-0 flex-1 outline-none"
      >
        <Outlet />
      </main>
      <GuestFooter />
    </div>
  );
}
