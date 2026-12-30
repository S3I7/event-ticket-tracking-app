export const isErrorResponse = (obj) => {
  return (
    obj &&
    typeof obj === "object" &&
    "error" in obj &&
    typeof obj.error === "string"
  );
};

export const EventStatusEnum = Object.freeze({
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  CANCELLED: "CANCELLED",
  COMPLETED: "COMPLETED",
});

export const TicketStatus = Object.freeze({
  PURCHASED: "PURCHASED",
  CANCELLED: "CANCELLED",
});

export const TicketValidationMethod = Object.freeze({
  QR_SCAN: "QR_SCAN",
  MANUAL: "MANUAL",
});

export const TicketValidationStatus = Object.freeze({
  VALID: "VALID",
  INVALID: "INVALID",
  EXPIRED: "EXPIRED",
});
