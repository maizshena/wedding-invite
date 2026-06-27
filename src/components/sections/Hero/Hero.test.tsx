import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HeroSection from "./Hero";
import { weddingData } from "@/data/wedding";

describe("HeroSection", () => {
  // ─── Rendering ──────────────────────────────────────────────────────────────

  it("renders a <section> element with the correct id", () => {
    render(<HeroSection data={weddingData} />);
    expect(document.querySelector("section#hero")).toBeInTheDocument();
  });

  it("renders the groom name", () => {
    render(<HeroSection data={weddingData} />);
    expect(
      screen.getByText(weddingData.groomName)
    ).toBeInTheDocument();
  });

  it("renders the bride name", () => {
    render(<HeroSection data={weddingData} />);
    expect(
      screen.getByText(weddingData.brideName)
    ).toBeInTheDocument();
  });

  it("renders the ampersand separator between names", () => {
    render(<HeroSection data={weddingData} />);
    expect(screen.getByTestId("couple-separator")).toBeInTheDocument();
  });

  it("renders the wedding date", () => {
    render(<HeroSection data={weddingData} />);
    expect(
      screen.getByText(weddingData.weddingDate)
    ).toBeInTheDocument();
  });

  it("renders the opening blessing phrase", () => {
    render(<HeroSection data={weddingData} />);
    expect(
      screen.getByText(/Dengan Rahmat Tuhan Yang Maha Esa/i)
    ).toBeInTheDocument();
  });

  // ─── Batik Frame ─────────────────────────────────────────────────────────────

  it("renders the BatikFrame decorative element", () => {
    render(<HeroSection data={weddingData} />);
    expect(screen.getByTestId("batik-frame")).toBeInTheDocument();
  });

  it("renders the couple photo placeholder", () => {
    render(<HeroSection data={weddingData} />);
    expect(screen.getByTestId("couple-photo")).toBeInTheDocument();
  });

  // ─── Scroll CTA ──────────────────────────────────────────────────────────────

  it("renders the scroll-down button", () => {
    render(<HeroSection data={weddingData} />);
    expect(
      screen.getByRole("button", { name: /gulir ke bawah/i })
    ).toBeInTheDocument();
  });

  it("scroll button links to the kisah-kami section", () => {
    render(<HeroSection data={weddingData} />);
    const btn = screen.getByRole("link", { name: /gulir ke bawah/i });
    expect(btn).toHaveAttribute("href", "#kisah-kami");
  });

  // ─── Accessibility ───────────────────────────────────────────────────────────

  it("couple photo has a descriptive aria-label", () => {
    render(<HeroSection data={weddingData} />);
    expect(screen.getByTestId("couple-photo")).toHaveAttribute(
      "aria-label",
      expect.stringContaining(weddingData.groomName)
    );
  });

  it("hero section has a visually hidden heading for screen readers", () => {
    render(<HeroSection data={weddingData} />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toBeInTheDocument();
  });
});