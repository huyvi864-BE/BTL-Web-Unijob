// Lucian UX/UI Prompt #256 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#256
import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  BriefcaseBusiness,
  Check,
  FileCheck2,
  GraduationCap,
  Leaf,
  Search,
  Users,
} from "lucide-react";
import { banner as bannerClasses } from "./styles.js";

export default function OpportunityBanner({ role }) {
  const student = role === "student";
  const [progress, setProgress] = useState(0);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let value = 0;
    function finish() {
      clearTimeout(timer);
      setProgress(100);
      setOpened(true);
    }
    function step() {
      value = Math.min(
        100,
        value +
          (Math.random() < 0.18
            ? 0
            : 2 + Math.floor(Math.random() * (value > 80 ? 4 : 9))),
      );
      setProgress(value);
      timer = setTimeout(
        value < 100 ? step : () => setOpened(true),
        value < 100 ? (Math.random() < 0.12 ? 260 : 45) : 300,
      );
    }
    function motionChanged(event) {
      if (event.matches) finish();
    }
    if (reducedMotion.matches) finish();
    else step();
    reducedMotion.addEventListener("change", motionChanged);
    return () => {
      clearTimeout(timer);
      reducedMotion.removeEventListener("change", motionChanged);
    };
  }, []);

  return (
    <section
      className={[bannerClasses.banner, opened ? bannerClasses.open : ""].join(
        " ",
      )}
      aria-labelledby="opportunity-title"
    >
      <div className={bannerClasses.site}>
        <div className={bannerClasses.bannerLabel} data-reveal>
          <span>UNIJOB / KHỞI ĐẦU MỚI</span>
          <Leaf size={16} aria-hidden="true" />
        </div>
        <div className={bannerClasses.art} data-reveal aria-hidden="true">
          <span className={bannerClasses.orbit} />
          <span className={bannerClasses.orbitSecond} />
          <div className={bannerClasses.document}>
            <span className={bannerClasses.docIcon}>
              {student ? (
                <GraduationCap size={29} strokeWidth={1.4} />
              ) : (
                <BuildingIcon />
              )}
            </span>
            <i />
            <i />
            <i />
            <span className={bannerClasses.checked}>
              <Check size={18} />
            </span>
          </div>
          <span className={bannerClasses.floatIcon}>
            <BriefcaseBusiness size={22} strokeWidth={1.5} />
          </span>
          <span className={bannerClasses.smallIcon}>
            {student ? <Search size={18} /> : <Users size={18} />}
          </span>
          <span className={bannerClasses.spark}>✦</span>
        </div>
        <div className={bannerClasses.copy} data-reveal>
          <h2 id="opportunity-title">
            {student ? (
              <>
                Cơ hội mới
                <br />
                bắt đầu từ bạn.
              </>
            ) : (
              <>
                Nhân tài mới.
                <br />
                Khởi đầu mới.
              </>
            )}
          </h2>
          <p>
            {student
              ? "Mang những điều bạn đã học đến một công việc thật sự phù hợp."
              : "Kết nối với những sinh viên nhiệt huyết, sẵn sàng học hỏi và đồng hành."}
          </p>
          <Link to={student ? "/" : "/employer/jobs"}>
            <BriefcaseBusiness size={16} aria-hidden="true" />
            {student ? "Khám phá việc làm" : "Quản lý tin tuyển dụng"}
          </Link>
        </div>
        <p className={bannerClasses.bottom} data-reveal>
          <FileCheck2 size={14} aria-hidden="true" />
          {student
            ? "Học hỏi. Trải nghiệm. Trưởng thành."
            : "Đúng người. Đúng cơ hội."}
        </p>
      </div>
      <div className={bannerClasses.loader} aria-hidden="true">
        <div className={bannerClasses.halfTop} />
        <div className={bannerClasses.halfBottom} />
        <span className={bannerClasses.loadingBrand}>UniJob</span>
        <div className={bannerClasses.counter}>
          <small>Đang mở thêm cơ hội</small>
          <div>
            {progress}
            <i>%</i>
          </div>
          <span className={bannerClasses.bar}>
            <i style={{ width: progress + "%" }} />
          </span>
        </div>
      </div>
    </section>
  );
}

function BuildingIcon() {
  return <Users size={29} strokeWidth={1.4} />;
}
