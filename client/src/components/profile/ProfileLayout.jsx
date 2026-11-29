import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowUpRight,
  BookOpen,
  Camera,
  BriefcaseBusiness,
  Building2,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  Code2,
  Eye,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Lightbulb,
  LoaderCircle,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  Users,
} from "lucide-react";
import { PROFILE_CONFIG } from "../../constants/profile.js";
import { websiteLabel } from "../../utils/profile.js";
import Avatar from "../common/Avatar.jsx";
import OpportunityBanner from "./OpportunityBanner.jsx";
import { layout as styles } from "./styles.js";
import { ui } from "./ui.js";

function EditButton({ label, onClick, disabled }) {
  return (
    <button
      type="button"
      className={ui.editButton}
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
    >
      <Pencil size={15} aria-hidden="true" />
    </button>
  );
}

function ProfileCompletion({ role, profile, user, onEdit, onEditAccount }) {
  const items =
    role === "student"
      ? [
          {
            label: "Học vấn",
            filled: profile?.university && profile?.major,
            field: "university",
          },
          {
            label: "Kỹ năng",
            filled: profile?.skills?.length,
            field: "skills",
          },
          { label: "Giới thiệu bản thân", filled: profile?.bio, field: "bio" },
          {
            label: "Portfolio / dự án",
            filled: profile?.portfolioUrl,
            field: "portfolioUrl",
          },
          { label: "Số điện thoại", filled: user.phone, account: true },
        ]
      : [
          { label: "Tên doanh nghiệp", filled: profile?.name, field: "name" },
          {
            label: "Lĩnh vực hoạt động",
            filled: profile?.industry,
            field: "industry",
          },
          { label: "Quy mô nhân sự", filled: profile?.size, field: "size" },
          { label: "Địa chỉ", filled: profile?.address, field: "address" },
          {
            label: "Giới thiệu doanh nghiệp",
            filled: profile?.description,
            field: "description",
          },
          { label: "Website", filled: profile?.website, field: "website" },
          { label: "Số điện thoại", filled: user.phone, account: true },
        ];
  const filled = items.filter((item) => item.filled).length;
  const percentage = Math.round((filled / items.length) * 100);
  const missing = items.filter((item) => !item.filled).slice(0, 3);

  return (
    <section className={styles.completion} aria-labelledby="completion-title">
      <div className={styles.completionTitle}>
        <h3 id="completion-title">Hoàn thiện hồ sơ</h3>
        <span>{percentage}%</span>
      </div>
      <progress
        value={filled}
        max={items.length}
        aria-label="Mức độ hoàn thiện thông tin hồ sơ"
      />
      <p>
        {missing.length
          ? "Thêm thông tin để hồ sơ của bạn rõ ràng và nổi bật hơn."
          : "Bạn đã bổ sung đầy đủ các nhóm thông tin cơ bản."}
      </p>
      {missing.length > 0 && (
        <ul>
          {missing.map((item) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() =>
                  item.account ? onEditAccount() : onEdit(item.field)
                }
              >
                <span className={styles.addMark}>+</span>
                {item.label}
                <ArrowUpRight size={13} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Biography({ text }) {
  const [expanded, setExpanded] = useState(false);
  const long = text.length > 600;
  return (
    <>
      <p className={ui.biography}>
        {long && !expanded ? text.slice(0, 600) + "…" : text}
      </p>
      {long && (
        <button
          type="button"
          className={styles.textButton}
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Thu gọn" : "Xem thêm"}
          <ChevronDown size={15} aria-hidden="true" />
        </button>
      )}
    </>
  );
}

function EmptySection({ description, action, onClick }) {
  return (
    <div className={styles.emptySection}>
      <p>{description}</p>
      <button type="button" className={styles.textButton} onClick={onClick}>
        <span aria-hidden="true">+</span>
        {action}
      </button>
    </div>
  );
}

function PortfolioCard({ role, url, name }) {
  const Icon = role === "student" ? Code2 : Building2;
  return (
    <a
      className={styles.portfolioCard}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className={styles.portfolioArt} aria-hidden="true">
        <span className={styles.artCircle} />
        <span className={styles.artWindow}>
          <i />
          <i />
          <i />
          <Icon size={45} strokeWidth={1.3} />
        </span>
        <ArrowUpRight size={21} className={styles.artArrow} />
      </div>
      <div className={styles.portfolioCopy}>
        <h3>
          {role === "student"
            ? "Portfolio của " + name
            : "Khám phá doanh nghiệp"}
        </h3>
        <p>
          {websiteLabel(url)}
          <ExternalLink size={13} aria-hidden="true" />
        </p>
      </div>
    </a>
  );
}

function ProfileGuide({ isStudent, onEdit }) {
  return (
    <section className={styles.contentSection}>
      <div className={styles.sectionHeading}>
        <h2>
          <Target size={21} aria-hidden="true" />
          {isStudent
            ? "Sẵn sàng cho cơ hội đầu tiên"
            : "Kết nối với ứng viên phù hợp"}
        </h2>
        <span className={styles.guideLabel}>CÙNG UNIJOB</span>
      </div>
      <p className={styles.guideIntro}>
        {isStudent
          ? "Một vài bước nhỏ giúp nhà tuyển dụng hiểu rõ hơn về bạn."
          : "Thông tin rõ ràng là bước đầu để xây dựng niềm tin với ứng viên."}
      </p>
      <div className={styles.guideGrid}>
        <button
          type="button"
          onClick={() => onEdit(isStudent ? "skills" : "description")}
        >
          <span>
            <Lightbulb size={21} strokeWidth={1.5} />
          </span>
          <strong>
            {isStudent ? "Thể hiện thế mạnh" : "Kể câu chuyện của bạn"}
          </strong>
          <small>
            {isStudent
              ? "Bổ sung kỹ năng bạn đã thực hành."
              : "Giới thiệu văn hóa và môi trường làm việc."}
          </small>
        </button>
        <button
          type="button"
          onClick={() => onEdit(isStudent ? "portfolioUrl" : "website")}
        >
          <span>
            <BookOpen size={21} strokeWidth={1.5} />
          </span>
          <strong>
            {isStudent ? "Chia sẻ điều đã làm" : "Mở thêm kết nối"}
          </strong>
          <small>
            {isStudent
              ? "Thêm dự án học tập hoặc portfolio."
              : "Bổ sung website chính thức của doanh nghiệp."}
          </small>
        </button>
        <Link to={isStudent ? "/" : "/employer/jobs"}>
          <span>
            <BriefcaseBusiness size={21} strokeWidth={1.5} />
          </span>
          <strong>{isStudent ? "Tìm một khởi đầu" : "Tìm đồng đội mới"}</strong>
          <small>
            {isStudent
              ? "Khám phá việc làm và kỳ thực tập."
              : "Quản lý các cơ hội tuyển dụng của bạn."}
          </small>
        </Link>
      </div>
    </section>
  );
}

export default function ProfileLayout({
  role,
  user,
  profile,
  loadState,
  loadError,
  retry,
  onEdit: openEditor,
  onAccount,
  onAvatar,
  onPreview,
  onDelete,
}) {
  const config = PROFILE_CONFIG[role];
  const isStudent = role === "student";
  const Icon = isStudent ? GraduationCap : Building2;
  const title = isStudent ? user.name : profile?.name || user.name;
  const biography = (isStudent ? profile?.bio : profile?.description) || "";
  const website = isStudent ? profile?.portfolioUrl : profile?.website;
  const ready = loadState === "ready";
  return (
    <div className={styles.page}>
      <div className={styles.workspaceGrid}>
        <article className={styles.profileCard}>
          <header className={styles.profileHeader}>
            <div className={styles.identity}>
              <button
                type="button"
                className={[ui.avatar, styles.avatarButton].join(" ")}
                aria-label="Đổi ảnh đại diện"
                title="Đổi ảnh đại diện"
                onClick={() => onAvatar()}
              >
                <Avatar src={user.avatarUrl} name={title} />
                <span aria-hidden="true">
                  <Camera size={15} />
                </span>
              </button>
              <div className={styles.identityText}>
                <span className={ui.roleLabel}>
                  <Icon size={13} aria-hidden="true" />
                  {config.label}
                </span>
                <h1>{title}</h1>
                {!isStudent && (
                  <p className={styles.location}>
                    <MapPin size={15} aria-hidden="true" />
                    <span>
                      {profile?.address ||
                        (loadState === "loading"
                          ? "Đang tải thông tin hồ sơ…"
                          : loadState === "error"
                            ? "Chưa tải được thông tin hồ sơ"
                            : "Chưa cập nhật địa chỉ")}
                    </span>
                  </p>
                )}
              </div>
            </div>
            <div className={styles.headerActions}>
              <button
                type="button"
                className={ui.primaryButton}
                disabled={!ready}
                onClick={() => onPreview()}
              >
                <Eye size={17} aria-hidden="true" />
                Xem hồ sơ chi tiết
              </button>
              <Link
                className={styles.headerLink}
                to={isStudent ? "/student/applications" : "/employer/jobs"}
              >
                <BriefcaseBusiness size={15} aria-hidden="true" />
                {isStudent ? "Đơn ứng tuyển của tôi" : "Quản lý tin tuyển dụng"}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </header>
          <div className={styles.profileSummary}>
            <span>
              <ShieldCheck size={16} aria-hidden="true" />
              {isStudent ? "Tài khoản sinh viên" : "Tài khoản nhà tuyển dụng"}
            </span>
            <span>
              <CheckCheck size={16} aria-hidden="true" />
              Thông tin do bạn cung cấp
            </span>
            <span>
              <Sparkles size={16} aria-hidden="true" />
              {isStudent ? "Học hỏi & phát triển" : "Kết nối & đồng hành"}
            </span>
          </div>

          <div className={styles.profileColumns}>
            <aside
              className={styles.sidebar}
              aria-label={
                isStudent
                  ? "Thông tin liên hệ và học vấn"
                  : "Thông tin liên hệ và doanh nghiệp"
              }
            >
              <section className={styles.sideSection}>
                <div className={styles.sectionHeading}>
                  <h2>
                    <Mail size={17} aria-hidden="true" />
                    Thông tin liên hệ
                  </h2>
                  <EditButton
                    label="Chỉnh sửa thông tin liên hệ"
                    onClick={() => onAccount()}
                  />
                </div>
                {!isStudent && (
                  <p className={styles.contactName}>
                    {user.name}
                    <span>Người liên hệ</span>
                  </p>
                )}
                <div className={styles.contactRow}>
                  <Mail size={16} aria-hidden="true" />
                  <span>{user.email}</span>
                </div>
                <div className={styles.contactRow}>
                  <Phone size={16} aria-hidden="true" />
                  <span>{user.phone || "Chưa thêm số điện thoại"}</span>
                </div>
              </section>

              <section className={styles.sideSection}>
                <div className={styles.sectionHeading}>
                  <h2>
                    {isStudent ? (
                      <GraduationCap size={18} aria-hidden="true" />
                    ) : (
                      <Building2 size={18} aria-hidden="true" />
                    )}
                    {isStudent ? "Học vấn" : "Thông tin doanh nghiệp"}
                  </h2>
                  <EditButton
                    label={
                      isStudent
                        ? "Chỉnh sửa học vấn"
                        : "Chỉnh sửa thông tin doanh nghiệp"
                    }
                    disabled={!ready}
                    onClick={() =>
                      openEditor(isStudent ? "university" : "name")
                    }
                  />
                </div>
                {loadState === "loading" ? (
                  <p className={ui.muted}>Đang tải…</p>
                ) : loadState === "error" ? (
                  <p className={ui.muted}>Chưa tải được thông tin.</p>
                ) : isStudent ? (
                  profile?.university ? (
                    <div className={styles.education}>
                      <span className={styles.educationIcon}>
                        <GraduationCap size={19} aria-hidden="true" />
                      </span>
                      <div>
                        <h3>{profile.university}</h3>
                        <p>{profile.major}</p>
                        {profile.graduationYear && (
                          <small>
                            Dự kiến tốt nghiệp {profile.graduationYear}
                          </small>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className={ui.muted}>
                      Thêm trường và ngành học để giới thiệu hành trình của bạn.
                    </p>
                  )
                ) : (
                  <div className={styles.companyFacts}>
                    <p>
                      <Users size={16} aria-hidden="true" />
                      <span>
                        {profile?.size
                          ? profile.size + " nhân sự"
                          : "Chưa cập nhật quy mô"}
                      </span>
                    </p>
                    <p>
                      <MapPin size={16} aria-hidden="true" />
                      <span>{profile?.address || "Chưa cập nhật địa chỉ"}</span>
                    </p>
                  </div>
                )}
              </section>

              {ready && (
                <ProfileCompletion
                  role={role}
                  profile={profile}
                  user={user}
                  onEdit={openEditor}
                  onEditAccount={() => onAccount()}
                />
              )}
              <div className={styles.sideNote}>
                <span>Hồ sơ của bạn trên UniJob</span>
                <p>
                  {isStudent
                    ? "Kết nối những điều bạn đang học với cơ hội việc làm phù hợp."
                    : "Giới thiệu doanh nghiệp và kết nối với những ứng viên phù hợp."}
                </p>
              </div>
            </aside>

            <div className={styles.mainContent}>
              {loadState === "loading" && (
                <div className={styles.loadingState} role="status">
                  <LoaderCircle
                    size={22}
                    className={ui.spin}
                    aria-hidden="true"
                  />
                  <p>Đang tải hồ sơ…</p>
                </div>
              )}
              {loadState === "error" && (
                <div className={styles.loadError} role="alert">
                  <h2>Chưa thể tải hồ sơ</h2>
                  <p>{loadError}</p>
                  <button
                    type="button"
                    className={ui.secondaryButton}
                    onClick={retry}
                  >
                    Tải lại hồ sơ
                  </button>
                </div>
              )}
              {ready && (
                <>
                  <section className={styles.contentSection}>
                    <div className={styles.sectionHeading}>
                      <div>
                        <p className={styles.sectionEyebrow}>
                          {isStudent
                            ? "Một chút về tôi"
                            : "Câu chuyện của chúng tôi"}
                        </p>
                        <h2>
                          <FileText size={21} aria-hidden="true" />
                          {isStudent
                            ? profile?.major || "Giới thiệu bản thân"
                            : "Về doanh nghiệp"}
                        </h2>
                      </div>
                      <EditButton
                        label={
                          isStudent
                            ? "Chỉnh sửa giới thiệu bản thân"
                            : "Chỉnh sửa giới thiệu doanh nghiệp"
                        }
                        onClick={() =>
                          openEditor(isStudent ? "bio" : "description")
                        }
                      />
                    </div>
                    {biography ? (
                      <Biography key={biography} text={biography} />
                    ) : (
                      <EmptySection
                        description={
                          isStudent
                            ? "Bạn đang quan tâm lĩnh vực nào? Hãy chia sẻ mục tiêu và điều bạn muốn mang đến công việc đầu tiên."
                            : "Chia sẻ lĩnh vực hoạt động, văn hóa và những điều làm nên doanh nghiệp của bạn."
                        }
                        action="Thêm giới thiệu"
                        onClick={() =>
                          openEditor(isStudent ? "bio" : "description")
                        }
                      />
                    )}
                  </section>

                  <section className={styles.contentSection}>
                    <div className={styles.sectionHeading}>
                      <h2>
                        {isStudent ? (
                          <Code2 size={21} aria-hidden="true" />
                        ) : (
                          <Building2 size={21} aria-hidden="true" />
                        )}
                        {isStudent ? "Kỹ năng" : "Lĩnh vực hoạt động"}
                      </h2>
                      <EditButton
                        label={
                          isStudent
                            ? "Chỉnh sửa kỹ năng"
                            : "Chỉnh sửa lĩnh vực hoạt động"
                        }
                        onClick={() =>
                          openEditor(isStudent ? "skills" : "industry")
                        }
                      />
                    </div>
                    {isStudent ? (
                      profile?.skills?.length ? (
                        <div className={ui.skillList}>
                          {profile.skills.map((skill) => (
                            <span key={skill}>{skill}</span>
                          ))}
                        </div>
                      ) : (
                        <EmptySection
                          description="Thêm những kỹ năng bạn đã học, thực hành hoặc muốn phát triển trong công việc."
                          action="Thêm kỹ năng"
                          onClick={() => openEditor("skills")}
                        />
                      )
                    ) : profile?.industry ? (
                      <div className={ui.skillList}>
                        <span>
                          <Building2 size={14} aria-hidden="true" />
                          {profile.industry}
                        </span>
                      </div>
                    ) : (
                      <EmptySection
                        description="Giúp ứng viên biết doanh nghiệp của bạn đang hoạt động trong lĩnh vực nào."
                        action="Thêm lĩnh vực"
                        onClick={() => openEditor("industry")}
                      />
                    )}
                  </section>

                  <section className={styles.contentSection}>
                    <div className={styles.sectionHeading}>
                      <h2>
                        <Globe size={21} aria-hidden="true" />
                        {isStudent
                          ? "Portfolio & dự án"
                          : "Website doanh nghiệp"}
                      </h2>
                      <EditButton
                        label={
                          isStudent
                            ? "Chỉnh sửa đường dẫn portfolio"
                            : "Chỉnh sửa website doanh nghiệp"
                        }
                        onClick={() =>
                          openEditor(isStudent ? "portfolioUrl" : "website")
                        }
                      />
                    </div>
                    {website ? (
                      <PortfolioCard
                        role={role}
                        url={website}
                        name={user.name}
                      />
                    ) : (
                      <EmptySection
                        description={
                          isStudent
                            ? "Bạn có dự án học tập, GitHub hoặc portfolio cá nhân? Thêm đường dẫn để giới thiệu những điều bạn đã làm."
                            : "Thêm website để sinh viên tìm hiểu thêm về doanh nghiệp và môi trường làm việc."
                        }
                        action={isStudent ? "Thêm portfolio" : "Thêm website"}
                        onClick={() =>
                          openEditor(isStudent ? "portfolioUrl" : "website")
                        }
                      />
                    )}
                  </section>
                  <ProfileGuide isStudent={isStudent} onEdit={openEditor} />
                  <footer className={styles.profileFooter}>
                    <p>
                      {profile
                        ? "Bạn có thể cập nhật hồ sơ bất cứ lúc nào."
                        : "Thêm những thông tin cơ bản để hoàn thiện hồ sơ."}
                    </p>
                    {profile && (
                      <button type="button" onClick={() => onDelete()}>
                        <Trash2 size={14} aria-hidden="true" />
                        Xóa hồ sơ chi tiết
                      </button>
                    )}
                  </footer>
                </>
              )}
            </div>
          </div>
        </article>
        <aside className={styles.rightRail} aria-label="Gợi ý dành cho bạn">
          <OpportunityBanner role={role} />
          <section className={styles.tipCard}>
            <span className={styles.tipIcon}>
              <Lightbulb size={21} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p className={styles.tipEyebrow}>MỘT CHÚT GỢI Ý</p>
            <h2>
              {isStudent ? "Chưa có kinh nghiệm?" : "Một hồ sơ rõ ràng hơn"}
            </h2>
            <p>
              {isStudent
                ? "Đồ án môn học, hoạt động câu lạc bộ hay dự án cá nhân đều có thể kể nên câu chuyện của bạn."
                : "Chia sẻ về đội ngũ, cách làm việc và điều sinh viên có thể học được khi gia nhập doanh nghiệp."}
            </p>
            <button
              type="button"
              onClick={() => openEditor(isStudent ? "bio" : "description")}
              disabled={!ready}
            >
              Bổ sung giới thiệu
              <Pencil size={14} aria-hidden="true" />
            </button>
          </section>
          <div className={styles.privacyNote}>
            <CircleHelp size={16} aria-hidden="true" />
            <p>
              Bạn chủ động cập nhật thông tin. Chỉ chia sẻ những nội dung phù
              hợp với hồ sơ nghề nghiệp.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
