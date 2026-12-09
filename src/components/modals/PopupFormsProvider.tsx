"use client";

import React, { useEffect, useState } from "react";
import {
  POPUP_FORM_EVENT,
  PopupFormEventDetail,
  PopupFormType,
  openAssessmentForm,
} from "@/lib/popupForms";
import { ContactFormModal } from "@/components/modals/ContactFormModal";
import { AssessmentFormModal } from "@/components/modals/AssessmentFormModal";

export function PopupFormsProvider() {
  const [activeForm, setActiveForm] = useState<PopupFormType | null>(null);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<PopupFormEventDetail>;
      const type = customEvent.detail?.type;
      if (type === "contact" || type === "assessment") {
        setActiveForm(type);
      }
    };

    const handleDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href="#contact"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      e.preventDefault();
      openAssessmentForm();
    };

    window.addEventListener(POPUP_FORM_EVENT, handleOpen);
    document.addEventListener("click", handleDocumentClick);
    return () => {
      window.removeEventListener(POPUP_FORM_EVENT, handleOpen);
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  useEffect(() => {
    const lenis = (
      window as unknown as {
        __webnoxLenis?: { stop?: () => void; start?: () => void };
      }
    ).__webnoxLenis;

    if (activeForm) {
      lenis?.stop?.();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start?.();
      document.body.style.overflow = "";
    }

    return () => {
      lenis?.start?.();
      document.body.style.overflow = "";
    };
  }, [activeForm]);

  const handleClose = () => setActiveForm(null);

  return (
    <>
      <ContactFormModal
        isOpen={activeForm === "contact"}
        onClose={handleClose}
      />
      <AssessmentFormModal
        isOpen={activeForm === "assessment"}
        onClose={handleClose}
      />
    </>
  );
}
