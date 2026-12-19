import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Footer from "@/components/Footer";

const { invokeMock } = vi.hoisted(() => ({ invokeMock: vi.fn() }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    functions: {
      invoke: invokeMock,
    },
  },
}));

const openSupport = () => {
  fireEvent.click(screen.getByRole("button", { name: "Support" }));
};

const fillValidSupportForm = () => {
  fireEvent.change(screen.getByLabelText("Name *"), { target: { value: "Jordan Ellis" } });
  fireEvent.change(screen.getByLabelText("Email *"), { target: { value: "jordan@example.com" } });
  fireEvent.change(screen.getByLabelText("Reason *"), { target: { value: "I need help with my account." } });
};

describe("Footer", () => {
  beforeEach(() => {
    invokeMock.mockReset();
  });

  it("links the store pages, keeps Support as a form and Contact as a mailto link", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/legal/privacy");
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/legal/terms");
    expect(screen.getByRole("link", { name: "Child safety" })).toHaveAttribute("href", "/child-safety");
    expect(screen.getByRole("link", { name: "Delete account" })).toHaveAttribute("href", "/delete-account");
    expect(screen.getByRole("button", { name: "Support" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "mailto:info@approach.live");
    expect(screen.getByText(/Approach LTD/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Safety" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Safety" })).not.toBeInTheDocument();
  });

  it("validates required fields and email before calling the server", async () => {
    render(<Footer />);
    openSupport();
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByLabelText("Name *")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Email *")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Reason *")).toHaveAttribute("aria-invalid", "true");
    expect(invokeMock).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Name *"), { target: { value: "Jordan Ellis" } });
    fireEvent.change(screen.getByLabelText("Email *"), { target: { value: "invalid" } });
    fireEvent.change(screen.getByLabelText("Reason *"), { target: { value: "Please help." } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByLabelText("Email *")).toHaveAttribute("aria-invalid", "true");
    expect(invokeMock).not.toHaveBeenCalled();
  });

  it("disables Send while submitting and shows success only after server confirmation", async () => {
    let resolveRequest: ((value: { data: { success: boolean }; error: null }) => void) | undefined;
    invokeMock.mockReturnValue(new Promise((resolve) => { resolveRequest = resolve; }));
    render(<Footer />);
    openSupport();
    fillValidSupportForm();
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByRole("button", { name: "Sending..." })).toBeDisabled();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    resolveRequest?.({ data: { success: true }, error: null });
    expect(await screen.findByRole("status")).toBeVisible();
    expect(invokeMock).toHaveBeenCalledWith("support-request", {
      body: {
        name: "Jordan Ellis",
        email: "jordan@example.com",
        reason: "I need help with my account.",
        website: "",
      },
    });
  });

  it("shows an error and no success state when the server rejects a request", async () => {
    invokeMock.mockResolvedValue({ data: null, error: new Error("Request failed") });
    render(<Footer />);
    openSupport();
    fillValidSupportForm();
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByRole("alert")).toBeVisible();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send" })).toBeEnabled();
  });
});
