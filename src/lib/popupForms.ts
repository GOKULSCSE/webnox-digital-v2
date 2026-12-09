export type PopupFormType = "contact" | "assessment";

export const POPUP_FORM_EVENT = "webnox:open-popup-form";

export interface PopupFormEventDetail {
  type: PopupFormType;
}

export function openPopupForm(type: PopupFormType) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<PopupFormEventDetail>(POPUP_FORM_EVENT, {
      detail: { type },
    }),
  );
}

/**
 * Opens the primary Contact Us consultation modal.
 * Used exclusively by the Home Hero "Build Your AI Solution" CTA.
 */
export function openContactForm() {
  openPopupForm("contact");
}

/**
 * Opens the 6-card Interactive Assessment pop-up modal.
 * Used across all other project/consultation CTA buttons site-wide.
 */
export function openAssessmentForm() {
  openPopupForm("assessment");
}
