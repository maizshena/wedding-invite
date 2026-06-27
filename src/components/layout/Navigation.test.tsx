import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navigation from "./Navigation";

const REQUIRED_NAV_LINKS = [
  { label: "Kisah Kami",   href: "#kisah-kami" },
  { label: "Detail Acara", href: "#detail-acara" },
  { label: "Lokasi",       href: "#peta-lokasi" },
  { label: "Galeri",       href: "#galeri-foto" },
  { label: "Konfirmasi",   href: "#konfirmasi-kehadiran" },
] as const;

describe("Navigation", () => {
  // ─── Rendering ──────────────────────────────────────────────────────────────

  it("renders a <nav> landmark element", () => {
    render(<Navigation coupleInitials="R & S" />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("renders the couple initials as a heading inside the nav", () => {
    render(<Navigation coupleInitials="R & S" />);
    expect(
      screen.getByRole("heading", { name: /R & S/i })
    ).toBeInTheDocument();
  });

  it("reflects a custom coupleInitials prop correctly", () => {
    render(<Navigation coupleInitials="A & B" />);
    expect(
      screen.getByRole("heading", { name: /A & B/i })
    ).toBeInTheDocument();
  });

  // ─── Links presence ──────────────────────────────────────────────────────────

  it("renders all 5 required section links in Bahasa Indonesia", () => {
    render(<Navigation coupleInitials="R & S" />);
    REQUIRED_NAV_LINKS.forEach(({ label }) => {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    });
  });

  it("renders exactly 5 navigation links — no more, no less", () => {
    render(<Navigation coupleInitials="R & S" />);
    expect(screen.getAllByRole("link")).toHaveLength(5);
  });

  // ─── Links correctness ───────────────────────────────────────────────────────

  it("each link points to its correct section anchor href", () => {
    render(<Navigation coupleInitials="R & S" />);
    REQUIRED_NAV_LINKS.forEach(({ label, href }) => {
      expect(screen.getByRole("link", { name: label })).toHaveAttribute(
        "href",
        href
      );
    });
  });

  // ─── Accessibility ───────────────────────────────────────────────────────────

  it("nav links are keyboard-focusable", async () => {
    const user = userEvent.setup();
    render(<Navigation coupleInitials="R & S" />);

    const firstLink = screen.getByRole("link", { name: "Kisah Kami" });
    await user.tab();
    expect(firstLink).toHaveFocus();
  });

  // ─── Sticky positioning ──────────────────────────────────────────────────────

  it("nav element carries the sticky positioning class", () => {
    render(<Navigation coupleInitials="R & S" />);
    const nav = screen.getByRole("navigation");
    expect(nav).toHaveClass("sticky");
  });
});