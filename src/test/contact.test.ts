import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact";
const valid = { name: "Gerardo", email: "gerardo@example.com", audience: "kids", message: "Quiero información del curso infantil.", trap: "" };
describe("Contact submissions", () => {
  it("accepts a complete school enquiry", () => expect(contactSchema.parse(valid).audience).toBe("kids"));
  it("rejects invalid reply addresses", () => expect(contactSchema.safeParse({ ...valid, email: "incorrecto" }).success).toBe(false));
  it("rejects oversized messages", () => expect(contactSchema.safeParse({ ...valid, message: "x".repeat(3001) }).success).toBe(false));
  it("only accepts the school audiences", () => expect(contactSchema.safeParse({ ...valid, audience: "admin" }).success).toBe(false));
});
