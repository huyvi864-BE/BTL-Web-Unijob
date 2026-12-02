import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, Navigate } from "react-router";

import SocialButtons from "../../components/auth/SocialButtons.jsx";
import AuthLayout from "../../components/auth/AuthLayout.jsx";
import illustration from "../../assets/auth/login.webp";
import { useAuth } from "../../context/useAuth.js";
import { login as loginClasses } from "../../components/auth/styles.js";

function destination(role) {
  return role === "employer" ? "/employer/jobs" : "/student/profile";
}

export default function LoginPage() {
  const { user, login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  async function submit({ email, password }) {
    setMessage("");

    try {
      await login({
        email: email.trim(),
        password,
      });
    } catch (error) {
      if (error.code === "ERR_CANCELED") return;

      setMessage(
        error.response?.data?.error?.message ||
          "Không thể đăng nhập. Hãy thử lại.",
      );
    }
  }

  if (user) {
    return <Navigate to={destination(user.role)} replace />;
  }

  return (
    <AuthLayout
      visual={
        <div className={loginClasses.feature}>
          <img
            className={loginClasses.illustration}
            src={illustration}
            alt=""
            width="1024"
            height="1024"
          />
          <div className={loginClasses.featureCopy}>
            <div>
              <h2>Từ giảng đường đến công việc đầu tiên.</h2>
              <p>
                Tìm cơ hội thực tập và việc làm bán thời gian phù hợp với bạn.
              </p>
            </div>
            <span className={loginClasses.featureArrow} aria-hidden="true">
              <ArrowDownRight size={23} />
            </span>
          </div>
        </div>
      }
    >
      <h1 id="login-title" className={loginClasses.title}>
        Chào mừng
        <br />
        bạn trở lại!
      </h1>

      <p className={loginClasses.intro}>
        Đăng nhập để tìm việc làm, khám phá kỳ thực tập và theo dõi hồ sơ ứng
        tuyển.
      </p>

      <form
        className={loginClasses.form}
        noValidate
        onSubmit={handleSubmit(submit)}
      >
        <div>
          <label className={loginClasses.label} htmlFor="login-email">
            Email
          </label>

          <div className={loginClasses.field}>
            <Mail
              size={19}
              className={loginClasses.fieldIcon}
              aria-hidden="true"
            />

            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="ban@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              {...register("email", {
                required: "Hãy nhập email.",
                validate: (value) =>
                  /^(\S+)@(\S+)\.(\S+)$/.test(value.trim()) ||
                  "Hãy nhập email hợp lệ.",
              })}
            />
          </div>

          {errors.email && (
            <p className={loginClasses.error} id="login-email-error">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className={loginClasses.label} htmlFor="login-password">
            Mật khẩu
          </label>

          <div className={loginClasses.field}>
            <LockKeyhole
              size={19}
              className={loginClasses.fieldIcon}
              aria-hidden="true"
            />

            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Nhập mật khẩu"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              {...register("password", {
                required: "Hãy nhập mật khẩu.",
              })}
            />

            <button
              className={loginClasses.eye}
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-controls="login-password"
              aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            >
              {showPassword ? (
                <EyeOff size={19} aria-hidden="true" />
              ) : (
                <Eye size={19} aria-hidden="true" />
              )}
            </button>
          </div>

          {errors.password && (
            <p className={loginClasses.error} id="login-password-error">
              {errors.password.message}
            </p>
          )}

          <div className={loginClasses.passwordHelp}>
            <button
              type="button"
              className={loginClasses.forgotPassword}
            >
              Quên mật khẩu?
            </button>
          </div>
        </div>

        {message && (
          <p className={loginClasses.error} role="alert">
            {message}
          </p>
        )}

        <button
          className={loginClasses.submit}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Đang đăng nhập…" : "Đăng nhập"}
          <ArrowRight size={19} aria-hidden="true" />
        </button>
      </form>

      <SocialButtons mode="login" />

      <p className={loginClasses.register}>
        Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
      </p>
    </AuthLayout>
  );
}
