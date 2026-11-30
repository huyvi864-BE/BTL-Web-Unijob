import { useAuth } from "../../context/useAuth.js";
import JobListPage from "../jobs/JobListPage.jsx";
import Banner from "../../components/home/Banner.jsx";
import Marquee from "../../components/home/Marquee.jsx";
import Faq from "../../components/home/Faq.jsx";

export default function HomePage() {
  const { user } = useAuth();

  if (user) return <JobListPage />;

  return (
    <>
      <Banner />
      <Marquee />

      <section id="viec-lam" aria-label="Danh sách việc làm" className="scroll-mt-20 py-4 sm:py-8">
        <JobListPage />
      </section>

      <Faq />

    </>
  );
}
