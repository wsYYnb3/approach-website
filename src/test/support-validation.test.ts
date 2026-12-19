import { describe, expect, it } from "vitest";
import { SUPPORT_LIMITS, supportFormSchema } from "@/lib/support-validation";

const validSupportRequest = {
  name: "Jordan Ellis",
  email: "jordan@example.com",
  reason: "I need help with my account.",
};

describe("support form validation", () => {
  it("requires name, email, and reason after trimming whitespace", () => {
    const result = supportFormSchema.safeParse({ name: " ", email: " ", reason: " " });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(new Set(result.error.issues.map((issue) => issue.path[0]))).toEqual(new Set(["email", "name", "reason"]));
    }
  });

  it("rejects an invalid email address", () => {
    expect(supportFormSchema.safeParse({ ...validSupportRequest, email: "not-an-email" }).success).toBe(false);
  });

  it("allows 100 name characters and rejects 101", () => {
    expect(supportFormSchema.safeParse({ ...validSupportRequest, name: "a".repeat(SUPPORT_LIMITS.nameMax) }).success).toBe(true);
    expect(supportFormSchema.safeParse({ ...validSupportRequest, name: "a".repeat(SUPPORT_LIMITS.nameMax + 1) }).success).toBe(false);
  });

  it("rejects an email longer than 254 characters", () => {
    const email = `${"a".repeat(SUPPORT_LIMITS.emailMax - 5)}@x.io`;
    expect(email).toHaveLength(SUPPORT_LIMITS.emailMax);
    expect(supportFormSchema.safeParse({ ...validSupportRequest, email: `${email}x` }).success).toBe(false);
  });

  it("allows 5000 reason characters and rejects 5001", () => {
    expect(supportFormSchema.safeParse({ ...validSupportRequest, reason: "a".repeat(SUPPORT_LIMITS.reasonMax) }).success).toBe(true);
    expect(supportFormSchema.safeParse({ ...validSupportRequest, reason: "a".repeat(SUPPORT_LIMITS.reasonMax + 1) }).success).toBe(false);
  });
});
