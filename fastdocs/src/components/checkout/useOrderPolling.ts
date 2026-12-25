"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";
import type { OrderRecord } from "@/lib/repositories/types";

export function formatOrderCountdown(msLeft: number): string {
  if (msLeft <= 0) return "00:00:00";
  const totalSec = Math.floor(msLeft / 1000);
  const h = Math.floor(totalSec / 3600)
    .toString()
    .padStart(2, "0");
  const m = Math.floor((totalSec % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const s = (totalSec % 60).toString().padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export function useOrderPolling(initialOrder: OrderRecord) {
  const [order, setOrder] = useState<OrderRecord>(initialOrder);
  const [countdown, setCountdown] = useState<string>(() =>
    formatOrderCountdown(Date.parse(initialOrder.expiresAt) - Date.now())
  );

  const pollStatus = useCallback(async () => {
    try {
      const data = await apiFetch<{
        id: string;
        status: OrderRecord["status"];
        confirmedAt: string | null;
        rejectedAt: string | null;
        rejectionReason: string | null;
      }>(`/api/orders/${order.id}/status`);

      setOrder((prev) => ({
        ...prev,
        status: data.status,
        confirmedAt: data.confirmedAt,
        rejectedAt: data.rejectedAt,
        rejectionReason: data.rejectionReason,
      }));
    } catch {
      // Ignore transient polling failures
    }
  }, [order.id]);

  // Countdown timer for pending orders
  useEffect(() => {
    if (order.status !== "pending") return;
    const tick = () => {
      const left = Date.parse(order.expiresAt) - Date.now();
      setCountdown(formatOrderCountdown(left));
      if (left <= 0) {
        void pollStatus();
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [order.status, order.expiresAt, pollStatus]);

  // Visibility-aware 15s polling when reported_paid (stops after 30 minutes)
  useEffect(() => {
    if (order.status !== "reported_paid") return;
    const startedAt = Date.now();
    const maxDurationMs = 30 * 60 * 1000;

    const interval = setInterval(() => {
      if (Date.now() - startedAt > maxDurationMs) {
        clearInterval(interval);
        return;
      }
      if (document.visibilityState === "visible") {
        void pollStatus();
      }
    }, 15000);

    function onVisibility() {
      if (document.visibilityState === "visible") {
        void pollStatus();
      }
    }
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [order.status, pollStatus]);

  return { order, setOrder, countdown, pollStatus };
}
