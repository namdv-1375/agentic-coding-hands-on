"use client";

import { useState, useCallback } from "react";
import { LinkIcon } from "@/components/ui/kudos-icons";
import { Toast } from "./toast";

type CopyLinkButtonProps = {
  kudosId: string;
};

export function CopyLinkButton({ kudosId }: CopyLinkButtonProps) {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleCopy = useCallback(async () => {
    const url = `${window.location.origin}/sun-kudos?kudos=${kudosId}`;
    try {
      await navigator.clipboard.writeText(url);
      setToastMessage("Link copied — ready to share!");
      setShowToast(true);
    } catch {
      // Fallback for older browsers
      try {
        const textarea = document.createElement("textarea");
        textarea.value = url;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setToastMessage("Link copied — ready to share!");
        setShowToast(true);
      } catch {
        setToastMessage("Khong the sao chep. Vui long thu lai.");
        setShowToast(true);
      }
    }
  }, [kudosId]);

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="
          flex items-center gap-1 px-4 py-4
          text-base font-bold text-[#00101A] rounded
          hover:bg-[#00101A]/5
          active:scale-95
          transition-all duration-150
          font-[family-name:var(--font-montserrat)]
        "
      >
        <LinkIcon className="w-4 h-4" />
        Copy Link
      </button>

      <Toast
        message={toastMessage}
        isVisible={showToast}
        onDismiss={() => setShowToast(false)}
      />
    </>
  );
}
