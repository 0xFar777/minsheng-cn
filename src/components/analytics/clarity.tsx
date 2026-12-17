import { useEffect } from "react";
import { env } from "@/env.mjs";

const OVERSEAS_ORIGIN = "https://minsheng.io";

export function ClarityAnalytics() {
  useEffect(() => {
    const projectId = env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
    // 看访客实际打开的域名。同一份构建挂到预览域名或其他域名时不记录。
    if (process.env.NODE_ENV !== "production") return;
    if (window.location.origin !== OVERSEAS_ORIGIN) return;
    if (!projectId || !/^[a-z0-9]+$/i.test(projectId)) return;

    void import("@microsoft/clarity")
      .then(({ default: clarity }) => {
        clarity.init(projectId);
      })
      .catch(() => undefined);
  }, []);

  return null;
}
