// Shared helpers for WhatsApp/email inquiry actions used by catering forms.
// WhatsApp: +251941009666 (Ethiopia). Email: tomiti2552@gmail.com.
export const WHATSAPP_NUMBER = "+251941009666";
export const CATERING_EMAIL = "tomiti2552@gmail.com";

export interface InquiryFields {
  eventType: string;
  guestCount: string;
  preferredDate: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  message: string;
}

const FIELDS = [
  "eventType",
  "guestCount",
  "preferredDate",
  "contactName",
  "contactEmail",
  "contactPhone",
  "message",
] as const;

function isInquiryFields(value: unknown): value is InquiryFields {
  if (typeof value !== "object" || value === null) return false;
  return FIELDS.every(
    (field) => typeof (value as Record<string, unknown>)[field] === "string"
  );
}

function cleanInquiryFields(value: unknown): InquiryFields {
  if (!isInquiryFields(value)) {
    throw new Error("Inquiry fields must be a plain object of strings.");
  }
  return {
    eventType: (value as InquiryFields).eventType.trim(),
    guestCount: (value as InquiryFields).guestCount.trim(),
    preferredDate: (value as InquiryFields).preferredDate.trim(),
    contactName: (value as InquiryFields).contactName.trim(),
    contactEmail: (value as InquiryFields).contactEmail.trim(),
    contactPhone: (value as InquiryFields).contactPhone.trim(),
    message: (value as InquiryFields).message.trim(),
  };
}

function buildWhatsAppUrl({ eventType, guestCount, preferredDate, contactName, contactEmail, contactPhone, message }: InquiryFields): string {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  const lines = [
    "Milk & Honey Catering Inquiry",
    "================================",
    `Event Type: ${eventType}`,
    `Guest Count: ${guestCount}`,
    `Preferred Date: ${preferredDate}`,
    `Contact Name: ${contactName}`,
    `Email: ${contactEmail}`,
    `Phone: ${contactPhone}`,
    `Notes: ${message}`,
  ];
  const text = lines.join("\n");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function buildMailtoUrl({ eventType, guestCount, preferredDate, contactName, contactEmail, contactPhone, message }: InquiryFields): string {
  const subject = `Catering Inquiry - ${contactName || "Milk & Honey"}`;
  const lines = [
    "Milk & Honey Catering Inquiry",
    "================================",
    `Event Type: ${eventType}`,
    `Guest Count: ${guestCount}`,
    `Preferred Date: ${preferredDate}`,
    `Contact Name: ${contactName}`,
    `Email: ${contactEmail}`,
    `Phone: ${contactPhone}`,
    `Notes: ${message}`,
  ];
  const body = lines.join("\n");
  return `mailto:${CATERING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export { buildWhatsAppUrl, buildMailtoUrl };
