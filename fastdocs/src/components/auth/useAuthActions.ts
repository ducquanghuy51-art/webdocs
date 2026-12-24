"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ClientApiError, apiFetch } from "@/lib/api/client";
import { createSupabaseBrowserClient } from "@/lib/auth/supabase-browser";

interface UseAuthActionsOptions {
  mode: "login" | "register";
  isMockMode: boolean;
  safeNext: string;
}

export function useAuthActions({
  mode,
  isMockMode,
  safeNext,
}: UseAuthActionsOptions) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  const isRegister = mode === "register";

  async function submitPasswordOrMock(params: {
    email: string;
    password: string;
    fullName: string;
  }) {
    setErrorMsg(null);
    setNoticeMsg(null);
    setLoading(true);

    try {
      if (isMockMode) {
        await apiFetch("/api/auth/session-sync", {
          method: "POST",
          body: JSON.stringify({
            email: params.email.trim(),
            fullName: isRegister ? params.fullName.trim() : undefined,
            mode,
          }),
        });
        router.push(safeNext);
        router.refresh();
        return;
      }

      const supabase = createSupabaseBrowserClient();
      if (isRegister) {
        const { data, error } = await supabase.auth.signUp({
          email: params.email.trim(),
          password: params.password,
          options: {
            data: { full_name: params.fullName.trim() || undefined },
          },
        });
        if (error) throw new Error(error.message);
        if (!data.session) {
          setNoticeMsg(
            "Đã gửi email xác nhận. Vui lòng kiểm tra hộp thư để hoàn tất đăng ký."
          );
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: params.email.trim(),
          password: params.password,
        });
        if (error) throw new Error("Email hoặc mật khẩu chưa chính xác.");
      }

      await apiFetch("/api/auth/session-sync", { method: "POST" });
      router.push(safeNext);
      router.refresh();
    } catch (err) {
      if (err instanceof ClientApiError || err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg("Đăng nhập không thành công. Vui lòng thử lại.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function submitMagicLink(email: string) {
    setErrorMsg(null);
    setNoticeMsg(null);
    setLoading(true);

    try {
      if (isMockMode) {
        const targetEmail = email.trim() || "hocvien@fastdocs.vn";
        window.location.href = `/auth/callback?email=${encodeURIComponent(
          targetEmail
        )}&next=${encodeURIComponent(safeNext)}`;
        return;
      }

      const supabase = createSupabaseBrowserClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
        safeNext
      )}`;
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: redirectTo },
      });
      if (error) throw new Error(error.message);

      setNoticeMsg(
        "Đã gửi liên kết đăng nhập một lần tới email của bạn. Vui lòng mở hộp thư để tiếp tục."
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Không thể gửi liên kết đăng nhập. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  }

  async function loginWithGoogle() {
    setErrorMsg(null);
    setNoticeMsg(null);

    if (isMockMode) {
      window.location.href = `/auth/callback?mockUserId=user-student-001&next=${encodeURIComponent(
        safeNext
      )}`;
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
        safeNext
      )}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (error) throw new Error(error.message);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Không thể kết nối Google OAuth. Vui lòng thử lại."
      );
      setLoading(false);
    }
  }

  async function quickMockSignIn(sampleEmail: string) {
    setErrorMsg(null);
    setLoading(true);
    try {
      await apiFetch("/api/auth/session-sync", {
        method: "POST",
        body: JSON.stringify({ email: sampleEmail, mode: "login" }),
      });
      router.push(safeNext);
      router.refresh();
    } catch (err) {
      setErrorMsg(
        err instanceof ClientApiError
          ? err.message
          : "Không thể đăng nhập tài khoản mẫu."
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    errorMsg,
    noticeMsg,
    submitPasswordOrMock,
    submitMagicLink,
    loginWithGoogle,
    quickMockSignIn,
  };
}
