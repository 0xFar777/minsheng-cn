import {
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { site } from "@/content/site/company";
import {
  getAllSwatchKits,
  getSwatchKit,
  type SwatchKitId,
} from "@/content/site/swatch-kits";
import { cn } from "@/utils/cn";
import { copyText, mailtoHref, telHref } from "@/utils/contact";

const SUBSTRATE_OPTIONS = [
  "PP / PE 塑胶",
  "喷粉 / 烤漆外壳",
  "不锈钢 / 阳极铝",
  "硅橡胶",
  "软质 PVC",
  "PCB / 高温遮蔽",
  "电池 / 高压绝缘",
  "其他",
] as const;

type SwatchKitPanelProps = {
  defaultSwatchKitId?: SwatchKitId;
  variant?: "compact" | "full";
  className?: string;
};

type CopiedTarget = "summary" | "wechat" | null;

export function SwatchKitPanel({
  defaultSwatchKitId = "custom-mix",
  variant = "compact",
  className,
}: SwatchKitPanelProps) {
  const baseId = useId();
  const [swatchKitId, setSwatchKitId] =
    useState<SwatchKitId>(defaultSwatchKitId);
  const [selectedSubstrates, setSelectedSubstrates] = useState<string[]>([]);
  const [customModels, setCustomModels] = useState("");
  const [notes, setNotes] = useState("");
  const [copiedTarget, setCopiedTarget] = useState<CopiedTarget>(null);
  const [copyFailed, setCopyFailed] = useState(false);
  const prevDefaultKitRef = useRef<SwatchKitId>(defaultSwatchKitId);
  const timerRef = useRef<number | null>(null);

  const allKits = useMemo(() => getAllSwatchKits(), []);
  const selectedKit = getSwatchKit(swatchKitId);
  const isCompact = variant === "compact";

  useEffect(() => {
    if (prevDefaultKitRef.current !== defaultSwatchKitId) {
      prevDefaultKitRef.current = defaultSwatchKitId;
      setSwatchKitId(defaultSwatchKitId);
    }
  }, [defaultSwatchKitId]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const toggleSubstrate = (label: string) => {
    setSelectedSubstrates((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  };

  const generatedMessage = useMemo(() => {
    const stripTrailingPunct = (text: string) =>
      text.trim().replace(/[，,。.;；!！]+$/, "");

    const lines = ["您好，我想申领测试样卡，请安排寄样试贴："];
    lines.push(
      swatchKitId === "custom-mix"
        ? `- 样卡包：${selectedKit.title}`
        : `- 样卡包：${selectedKit.title}（${selectedKit.itemsSummary}）`,
    );
    if (selectedSubstrates.length > 0) {
      lines.push(`- 待贴合材质：${selectedSubstrates.join("、")}`);
    }
    const cleanCustom = stripTrailingPunct(customModels);
    if (cleanCustom) {
      lines.push(`- 补充型号：${cleanCustom}`);
    }
    const cleanNotes = stripTrailingPunct(notes);
    if (cleanNotes) {
      lines.push(`- 工况备注：${cleanNotes}`);
    }
    return lines.join("\n");
  }, [
    customModels,
    notes,
    selectedKit.itemsSummary,
    selectedKit.title,
    selectedSubstrates,
    swatchKitId,
  ]);

  const handleCopy = async (target: "summary" | "wechat", text: string) => {
    const ok = await copyText(text);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    if (!ok) {
      setCopiedTarget(null);
      setCopyFailed(true);
      timerRef.current = window.setTimeout(() => setCopyFailed(false), 4000);
      return;
    }
    setCopyFailed(false);
    setCopiedTarget(target);
    timerRef.current = window.setTimeout(() => setCopiedTarget(null), 2500);
  };

  const mailLink = mailtoHref(
    site.contact.email,
    `[样卡申领] ${selectedKit.title}`,
    generatedMessage,
  );
  const primaryPhone = site.contact.phones[0];

  const inputClass =
    "mt-1.5 block w-full rounded-sm border border-border bg-bg px-3 py-2 text-sm text-ink placeholder:text-secondary/70 transition-colors duration-ui focus:border-accent focus:outline-none";

  return (
    <div className={cn("space-y-4", className)}>
      {/* Kit Selector */}
      <div className="rounded-md border border-accent/25 bg-accent-soft/45 p-3.5 sm:p-4">
        <label
          htmlFor={`${baseId}-kit`}
          className="block text-xs font-semibold text-ink"
        >
          选择对比样卡包
        </label>
        <select
          id={`${baseId}-kit`}
          name="swatchKit"
          value={swatchKitId}
          onChange={(e) => setSwatchKitId(e.target.value as SwatchKitId)}
          className="mt-1.5 block w-full rounded-sm border border-border bg-bg px-3 py-2 text-sm font-medium text-ink transition-colors duration-ui focus:border-accent focus:outline-none"
        >
          {allKits.map((kit) => (
            <option key={kit.id} value={kit.id}>
              {kit.title}
            </option>
          ))}
        </select>
        <p className="mt-2.5 text-xs font-medium text-ink">
          样卡包含常备小样：
        </p>
        <ul className="mt-1.5 space-y-1 text-xs leading-5 text-secondary">
          {selectedKit.items.map((item) => (
            <li key={item} className="flex items-start gap-1.5">
              <Icon
                icon={CheckCircle2}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[11px] leading-5 text-secondary">
          适用场景：{selectedKit.bestFor}
        </p>
      </div>

      {/* Substrate Chips */}
      <fieldset className="m-0 rounded-md border border-border bg-elevated/70 p-3.5 sm:p-4">
        <legend className="px-1 text-xs font-medium text-ink">
          待贴合材质 / 工艺工况（可多选）
        </legend>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SUBSTRATE_OPTIONS.map((opt) => {
            const active = selectedSubstrates.includes(opt);
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSubstrate(opt)}
                className={cn(
                  "min-h-9 rounded-sm border px-3 py-1.5 text-xs transition-colors duration-ui focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-bg text-ink hover:border-border-hover",
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Optional Add-ons */}
      <div
        className={cn(
          "grid gap-3.5",
          isCompact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2",
        )}
      >
        <div>
          <label
            htmlFor={`${baseId}-custom-models`}
            className="block text-xs font-medium text-ink"
          >
            补充或更换指定型号（选填）
          </label>
          <input
            id={`${baseId}-custom-models`}
            type="text"
            maxLength={120}
            placeholder="例如：额外想测 3M 9472LE 或 0.25 mm 青稞纸"
            value={customModels}
            onChange={(e) => setCustomModels(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-notes`}
            className="block text-xs font-medium text-ink"
          >
            最高温度或试贴备注（选填）
          </label>
          <input
            id={`${baseId}-notes`}
            type="text"
            maxLength={200}
            placeholder="例如：耐温 120°C、粗咬花塑壳担心翘边"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Live Preview */}
      <div className="rounded-md border border-border bg-muted/50 p-3.5">
        <p className="text-[11px] font-medium text-secondary">
          已自动生成申领清单（复制发微信或点击发邮件即可）：
        </p>
        <p className="mt-1.5 select-all whitespace-pre-line break-words text-xs leading-6 text-ink sm:text-[13px]">
          {generatedMessage}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => handleCopy("summary", generatedMessage)}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Icon
            icon={copiedTarget === "summary" ? Check : Copy}
            className="h-4 w-4 shrink-0"
          />
          <span>
            {copiedTarget === "summary"
              ? "已复制清单，去微信粘贴发送"
              : "复制申领清单（发微信）"}
          </span>
        </button>

        {copyFailed ? (
          <p className="text-center text-xs text-secondary" role="status">
            当前浏览器不支持自动复制，请长按上方清单手动复制
          </p>
        ) : null}

        <div
          className={cn(
            "grid gap-2",
            primaryPhone ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2",
          )}
        >
          <button
            type="button"
            onClick={() => handleCopy("wechat", site.contact.wechat)}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-border bg-bg px-3 text-xs font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-muted/60"
          >
            <Icon
              icon={copiedTarget === "wechat" ? Check : MessageCircle}
              className="h-3.5 w-3.5 shrink-0 text-accent"
            />
            <span className="truncate">
              {copiedTarget === "wechat"
                ? "已复制微信号"
                : `复制微信 · ${site.contact.wechat}`}
            </span>
          </button>

          <a
            href={mailLink}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-border bg-bg px-3 text-xs font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-muted/60"
          >
            <Icon icon={Mail} className="h-3.5 w-3.5 shrink-0 text-accent" />
            <span>发邮件申领</span>
          </a>

          {primaryPhone ? (
            <a
              href={telHref(primaryPhone)}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-border bg-bg px-3 text-xs font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-muted/60"
            >
              <Icon icon={Phone} className="h-3.5 w-3.5 shrink-0 text-accent" />
              <span className="truncate">致电 {primaryPhone}</span>
            </a>
          ) : null}
        </div>
      </div>

      {/* Domestic Policy Note */}
      <p className="flex items-start gap-2 rounded-sm border border-border bg-elevated/70 px-3 py-2.5 text-[11px] leading-5 text-secondary">
        <Icon
          icon={Info}
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
        />
        <span>
          常备原材试贴小样及现有公模规格可寄样试贴；来图非标开模按图核价，大货达约定数量可抵扣或退还，支持开具增值税专票/普票。
        </span>
      </p>
    </div>
  );
}
