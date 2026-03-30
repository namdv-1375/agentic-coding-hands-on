"use client";

import { useState, useEffect, useRef } from "react";
import type { KudosUserProfile, TiptapContent } from "@/types/kudos";
import { RecipientSearch } from "./recipient-search";
import { HashtagInput } from "./hashtag-input";
import { Toast } from "./toast";

type ComposeKudosDialogProps = {
  onClose: () => void;
  onSuccess?: () => void;
};

type FormErrors = {
  recipient?: string;
  title?: string;
  content?: string;
  hashtags?: string;
};

const EMPTY_CONTENT: TiptapContent = { type: "doc", content: [] };

export function ComposeKudosDialog({ onClose, onSuccess }: ComposeKudosDialogProps) {
  const [recipient, setRecipient] = useState<KudosUserProfile | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedHashtags, setSelectedHashtags] = useState<string[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  const isFormValid = !!recipient && title.trim().length > 0 && content.trim().length > 0 && selectedHashtags.length > 0;

  useEffect(() => {
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!recipient) newErrors.recipient = "Vui lòng chọn người nhận";
    if (!title.trim()) newErrors.title = "Vui lòng nhập danh hiệu";
    if (!content.trim()) newErrors.content = "Vui lòng nhập nội dung";
    if (selectedHashtags.length === 0) newErrors.hashtags = "Vui lòng chọn ít nhất 1 hashtag";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || !recipient) return;

    setIsSubmitting(true);
    try {
      const tiptapContent: TiptapContent = {
        type: "doc",
        content: [{ type: "paragraph", content: [{ type: "text", text: content }] }],
      };

      const response = await fetch("/api/kudos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          receiver_id: recipient.id,
          title: title.trim(),
          content: tiptapContent,
          is_anonymous: isAnonymous,
          hashtags: selectedHashtags,
          image_urls: imageUrls,
        }),
      });

      if (!response.ok) throw new Error("Submit failed");

      setToastMessage("Kudos đã được gửi thành công!");
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 1500);
    } catch {
      setToastMessage("Gửi kudos thất bại. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleBackdropClick(e: React.MouseEvent) {
    if (e.target === dialogRef.current) {
      onClose();
    }
  }

  return (
    <>
      <dialog
        ref={dialogRef}
        onClick={handleBackdropClick}
        onClose={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="compose-kudos-title"
        className="
          fixed inset-0 z-50
          bg-transparent backdrop:bg-[#00101A]/80
          m-auto p-0
          w-full h-dvh rounded-none
          md:w-[90vw] md:max-w-[752px] md:h-auto md:max-h-[90vh] md:rounded-3xl md:shadow-[0_20px_25px_rgba(0,0,0,0.15)]
          lg:w-[752px] lg:p-0
          overflow-hidden
        "
      >
        <div className="bg-[#FFF8E1] p-4 md:p-6 lg:p-10 overflow-y-auto max-h-dvh md:max-h-[90vh] flex flex-col gap-8">
          {/* Title */}
          <h2
            id="compose-kudos-title"
            className="text-[32px] font-bold leading-[40px] text-center text-[#00101A] font-[family-name:var(--font-montserrat)]"
          >
            Gửi lời cám ơn và ghi nhận đến đồng đội
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            {/* Người nhận */}
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
              <div className="flex items-center gap-0.5 shrink-0">
                <span className="text-[22px] font-bold leading-7 text-[#00101A] font-[family-name:var(--font-montserrat)]">
                  Người nhận
                </span>
                <span className="text-base font-bold text-[#CF1322] font-[family-name:var(--font-montserrat)]">
                  *
                </span>
              </div>
              <div className="flex-1">
                <RecipientSearch
                  selectedRecipient={recipient}
                  onSelect={setRecipient}
                  onClear={() => setRecipient(null)}
                />
              </div>
              {errors.recipient && (
                <p className="text-sm font-medium text-[#CF1322] mt-1 font-[family-name:var(--font-montserrat)]">
                  {errors.recipient}
                </p>
              )}
            </div>

            {/* Danh hiệu */}
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
                <div className="flex items-center gap-0.5 shrink-0">
                  <span className="text-[22px] font-bold leading-7 text-[#00101A] font-[family-name:var(--font-montserrat)]">
                    Danh hiệu
                  </span>
                  <span className="text-base font-bold text-[#CF1322] font-[family-name:var(--font-montserrat)]">
                    *
                  </span>
                </div>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                  placeholder="Dành tặng một danh hiệu cho đồng đội"
                  aria-required="true"
                  className="
                    flex-1 h-14 px-6 py-4
                    border border-[#998C5F] rounded-lg
                    bg-transparent text-base font-bold leading-6 text-[#00101A]
                    placeholder:text-[#999] placeholder:tracking-[0.15px]
                    outline-none focus:border-[#FFEA9E]
                    font-[family-name:var(--font-montserrat)]
                  "
                />
              </div>
              <p className="text-base font-bold leading-6 text-[#999] font-[family-name:var(--font-montserrat)]">
                Ví dụ: Người truyền động lực cho tôi.{"\n"}
                Danh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn.
              </p>
              {errors.title && (
                <p className="text-sm font-medium text-[#CF1322] font-[family-name:var(--font-montserrat)]">
                  {errors.title}
                </p>
              )}
            </div>

            {/* Content (temporary textarea — Phase 4 replaces with Tiptap) */}
            <div className="flex flex-col gap-1">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                placeholder="Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!"
                aria-required="true"
                className="
                  w-full px-6 py-4 min-h-[200px]
                  border border-[#998C5F] rounded-lg
                  bg-transparent text-base font-bold leading-6 text-[#00101A]
                  placeholder:text-[#999] placeholder:tracking-[0.15px]
                  outline-none focus:border-[#FFEA9E]
                  resize-none font-[family-name:var(--font-montserrat)]
                "
              />
              <p className="text-base font-bold leading-6 text-[#00101A] font-[family-name:var(--font-montserrat)]">
                Bạn có thể &quot;@ + tên&quot; để nhắc tới đồng nghiệp khác
              </p>
              {errors.content && (
                <p className="text-sm font-medium text-[#CF1322] font-[family-name:var(--font-montserrat)]">
                  {errors.content}
                </p>
              )}
            </div>

            {/* Hashtags */}
            <HashtagInput
              selected={selectedHashtags}
              onChange={setSelectedHashtags}
              error={errors.hashtags}
            />

            {/* Anonymous checkbox */}
            <label className="flex items-center gap-4 cursor-pointer">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="
                  w-6 h-6 shrink-0
                  border border-[#999] rounded
                  appearance-none cursor-pointer
                  checked:bg-[#FFEA9E] checked:border-[#998C5F]
                  transition-colors
                "
              />
              <span className="text-[22px] font-bold leading-7 text-[#999] font-[family-name:var(--font-montserrat)]">
                Gửi lời cám ơn và ghi nhận ẩn danh
              </span>
            </label>

            {/* Action buttons */}
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={onClose}
                className="
                  flex items-center justify-center gap-2
                  px-10 py-4
                  border border-[#998C5F] rounded-lg
                  bg-transparent
                  text-base font-bold text-[#00101A]
                  hover:bg-black/5
                  transition-colors
                  font-[family-name:var(--font-montserrat)]
                "
              >
                Hủy
                <span className="text-lg leading-none">✕</span>
              </button>
              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className="
                  flex-1 flex items-center justify-center gap-2
                  h-[60px] rounded-lg
                  bg-[#FFEA9E] text-[#00101A]
                  text-[22px] font-bold leading-7
                  hover:brightness-95
                  disabled:bg-[#E0E0E0] disabled:text-[#9CA3AF] disabled:cursor-not-allowed
                  transition-all
                  font-[family-name:var(--font-montserrat)]
                "
              >
                {isSubmitting ? "Đang gửi..." : "Gửi"}
                {!isSubmitting && <span className="text-lg">▷</span>}
              </button>
            </div>
          </form>
        </div>
      </dialog>

      <Toast
        message={toastMessage}
        isVisible={!!toastMessage}
        onDismiss={() => setToastMessage("")}
      />
    </>
  );
}
