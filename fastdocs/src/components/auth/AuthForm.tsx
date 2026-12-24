"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuthActions } from "./useAuthActions";

interface AuthFormProps {
  mode: "login" | "register";
  isMockMode: boolean;
  /** Bản build chưa có đăng nhập thật: chỉ hiện thông báo. */
  unavailable?: boolean;
  nextPath: string;
  reason?: string;
}

/**
 * Editorial Spark authentication form supporting Email+Password, Google OAuth, and Magic Link/OTP
 * Biểu mẫu đăng nhập/đăng ký 3 phương thức chuẩn Editorial Spark
 */
export function AuthForm({ mode, isMockMode, unavailable, nextPath, reason }: AuthFormProps) {
  const [authMethod, setAuthMethod] = useState<"password" | "magic">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const isRegister = mode === "register";
  const safeNext = nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/";
  const {
    loading,
    errorMsg,
    noticeMsg,
    submitPasswordOrMock,
    submitMagicLink,
    loginWithGoogle,
    quickMockSignIn,
  } = useAuthActions({ mode, isMockMode, safeNext });

  async function handlePasswordOrMockSubmit(e: React.FormEvent) {
    e.preventDefault();
    await submitPasswordOrMock({ email, password, fullName });
  }

  async function handleMagicLinkSubmit(e: React.FormEvent) {
    e.preventDefault();
    await submitMagicLink(email);
  }

  async function handleGoogleLogin() {
    await loginWithGoogle();
  }

  async function handleQuickMockSignIn(sampleEmail: string) {
    await quickMockSignIn(sampleEmail);
  }

  if (unavailable) {
    return (
      <div
        role="status"
        className="w-full max-w-md rounded-md border p-6 sm:p-8"
        style={{ backgroundColor: "var(--store-surface)", borderColor: "var(--store-border)" }}
      >
        <h1 className="font-serif-display text-3xl font-bold tracking-tight">
          {isRegister ? "Tạo tài khoản mới" : "Đăng nhập vào Tủ sách"}
        </h1>
        <p className="mt-3 text-sm" style={{ color: "var(--store-muted)" }}>
          Đăng nhập chưa được cấu hình trên máy chủ này. Bạn vẫn đọc được các bài miễn phí.
        </p>
      </div>
    );
  }

  return (
    <div
      className="w-full max-w-md rounded-md border p-6 sm:p-8"
      style={{
        backgroundColor: "var(--store-surface)",
        borderColor: "var(--store-border)",
      }}
    >
      <div className="mb-6">
        <p
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--store-accent)" }}
        >
          Tài khoản học tập FastDocs
        </p>
        <h1 className="font-serif-display mt-1.5 text-3xl font-bold tracking-tight">
          {isRegister ? "Tạo tài khoản mới" : "Đăng nhập vào Tủ sách"}
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--store-muted)" }}>
          {isRegister
            ? "Mỗi tài khoản học viên được phép đăng nhập tối đa 2 thiết bị cùng lúc."
            : "Quản lý sách chuyên khảo, tiến độ học và thiết bị đang sử dụng."}
        </p>
      </div>

      {reason === "device_revoked" && (
        <div
          className="mb-4 rounded-md border px-3.5 py-2.5 text-sm"
          style={{
            backgroundColor: "var(--sem-warn-bg)",
            color: "var(--sem-warn-text)",
            borderColor: "var(--store-border)",
          }}
        >
          Tài khoản đã đăng nhập trên thiết bị mới nên phiên thiết bị cũ này đã tự
          động đăng xuất. Vui lòng đăng nhập lại.
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="mb-4 rounded-md border px-3.5 py-2.5 text-sm"
          style={{
            backgroundColor: "var(--sem-err-bg)",
            color: "var(--sem-err-text)",
            borderColor: "var(--store-border)",
          }}
        >
          {errorMsg}
        </div>
      )}

      {noticeMsg && (
        <div
          className="mb-4 rounded-md border px-3.5 py-2.5 text-sm"
          style={{
            backgroundColor: "var(--sem-ok-bg)",
            color: "var(--sem-ok-text)",
            borderColor: "var(--store-border)",
          }}
        >
          {noticeMsg}
        </div>
      )}

      <button
        type="button"
        disabled={loading}
        onClick={handleGoogleLogin}
        className="flex w-full items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-85 disabled:opacity-60"
        style={{
          backgroundColor: "var(--store-surface-subtle)",
          borderColor: "var(--store-border)",
          color: "var(--store-text)",
        }}
      >
        <span>Tiếp tục với Google</span>
      </button>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1" style={{ backgroundColor: "var(--store-border)" }} />
        <span className="text-xs" style={{ color: "var(--store-muted)" }}>
          hoặc dùng email
        </span>
        <div className="h-px flex-1" style={{ backgroundColor: "var(--store-border)" }} />
      </div>

      <div
        className="mb-4 grid grid-cols-2 rounded-md border p-1 text-xs font-medium"
        style={{
          borderColor: "var(--store-border)",
          backgroundColor: "var(--store-surface-subtle)",
        }}
      >
        <button
          type="button"
          onClick={() => setAuthMethod("password")}
          className="rounded px-2 py-1.5 transition-colors"
          style={
            authMethod === "password"
              ? {
                  backgroundColor: "var(--store-surface)",
                  color: "var(--store-text)",
                }
              : { color: "var(--store-muted)" }
          }
        >
          Email &amp; Mật khẩu
        </button>
        <button
          type="button"
          onClick={() => setAuthMethod("magic")}
          className="rounded px-2 py-1.5 transition-colors"
          style={
            authMethod === "magic"
              ? {
                  backgroundColor: "var(--store-surface)",
                  color: "var(--store-text)",
                }
              : { color: "var(--store-muted)" }
          }
        >
          Magic Link / OTP
        </button>
      </div>

      {authMethod === "password" ? (
        <form onSubmit={handlePasswordOrMockSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label
                htmlFor="auth-fullname"
                className="mb-1.5 block text-sm font-medium"
              >
                Họ và tên
              </label>
              <input
                id="auth-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Minh Anh"
                className="w-full rounded-md border px-3 py-2 text-sm outline-none"
                style={{
                  backgroundColor: "var(--store-bg)",
                  borderColor: "var(--store-border)",
                  color: "var(--store-text)",
                }}
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1.5 block text-sm font-medium">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hocvien@fastdocs.vn"
              className="w-full rounded-md border px-3 py-2 text-sm outline-none"
              style={{
                backgroundColor: "var(--store-bg)",
                borderColor: "var(--store-border)",
                color: "var(--store-text)",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-1.5 block text-sm font-medium"
            >
              Mật khẩu
            </label>
            <input
              id="auth-password"
              type="password"
              required={!isMockMode}
              minLength={isMockMode ? undefined : 6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isMockMode ? "Chế độ mock: có thể bỏ trống" : "Tối thiểu 6 ký tự"}
              className="w-full rounded-md border px-3 py-2 text-sm outline-none"
              style={{
                backgroundColor: "var(--store-bg)",
                borderColor: "var(--store-border)",
                color: "var(--store-text)",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{
              backgroundColor: "var(--store-accent)",
              color: "var(--store-on-accent)",
            }}
          >
            {loading
              ? "Đang xử lý..."
              : isRegister
              ? "Tạo tài khoản"
              : "Đăng nhập"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleMagicLinkSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="auth-magic-email"
              className="mb-1.5 block text-sm font-medium"
            >
              Email nhận liên kết đăng nhập
            </label>
            <input
              id="auth-magic-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hocvien@fastdocs.vn"
              className="w-full rounded-md border px-3 py-2 text-sm outline-none"
              style={{
                backgroundColor: "var(--store-bg)",
                borderColor: "var(--store-border)",
                color: "var(--store-text)",
              }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{
              backgroundColor: "var(--store-accent)",
              color: "var(--store-on-accent)",
            }}
          >
            {loading ? "Đang gửi..." : "Gửi Magic Link / OTP"}
          </button>
        </form>
      )}

      {isMockMode && (
        <div
          className="mt-6 rounded-md border p-3.5"
          style={{
            backgroundColor: "var(--store-surface-subtle)",
            borderColor: "var(--store-border)",
          }}
        >
          <p className="text-xs font-semibold" style={{ color: "var(--store-text)" }}>
            Chế độ Mock — Chọn nhanh tài khoản kiểm thử:
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleQuickMockSignIn("hocvien@fastdocs.vn")}
              className="rounded border px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: "var(--store-surface)",
                borderColor: "var(--store-border)",
                color: "var(--store-text)",
              }}
            >
              Học viên (tối đa 2 thiết bị)
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => handleQuickMockSignIn("admin@fastdocs.vn")}
              className="rounded border px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: "var(--store-surface)",
                borderColor: "var(--store-border)",
                color: "var(--store-secondary)",
              }}
            >
              Admin (tối đa 5 thiết bị)
            </button>
          </div>
        </div>
      )}

      <p className="mt-6 text-center text-sm" style={{ color: "var(--store-muted)" }}>
        {isRegister ? "Đã có tài khoản? " : "Chưa có tài khoản? "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-semibold underline"
          style={{ color: "var(--store-secondary)" }}
        >
          {isRegister ? "Đăng nhập ngay" : "Đăng ký tài khoản"}
        </Link>
      </p>
    </div>
  );
}
