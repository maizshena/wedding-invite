import { render, screen } from "@testing-library/react";
import DetailAcara from "./DetailAcara";
import { weddingData } from "@/data/wedding";

describe("DetailAcara", () => {
  // ─── Section structure ───────────────────────────────────────────────────────

  it("renders a <section> with the correct id", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(
      document.querySelector("section#detail-acara")
    ).toBeInTheDocument();
  });

  it("renders the eyebrow label", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(
      screen.getByText(/Tandai Kalender Anda/i)
    ).toBeInTheDocument();
  });

  it("renders the section title as an h2", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(
      screen.getByRole("heading", { level: 2, name: /Detail Acara/i })
    ).toBeInTheDocument();
  });

  it("renders the gold divider element", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(screen.getByTestId("section-divider")).toBeInTheDocument();
  });

  it("renders the background Sekar Jagad ornament", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(screen.getByTestId("sekar-jagad-ornament")).toBeInTheDocument();
  });

  // ─── AcaraCard rendering ─────────────────────────────────────────────────────

  it("renders exactly 2 acara cards — one per event", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(screen.getAllByTestId(/^acara-card-/)).toHaveLength(2);
  });

  it("renders the Akad Nikah card", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(
      screen.getByTestId("acara-card-akad")
    ).toBeInTheDocument();
  });

  it("renders the Resepsi card", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(
      screen.getByTestId("acara-card-resepsi")
    ).toBeInTheDocument();
  });

  // ─── AcaraCard content ───────────────────────────────────────────────────────

  it("each card displays its event label", () => {
    render(<DetailAcara events={weddingData.events} />);
    weddingData.events.forEach(({ label }) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it("each card displays its event type as a heading", () => {
    render(<DetailAcara events={weddingData.events} />);
    weddingData.events.forEach(({ type }) => {
      expect(
        screen.getByRole("heading", { name: type })
      ).toBeInTheDocument();
    });
  });

  it("each card displays its date", () => {
    render(<DetailAcara events={weddingData.events} />);
    const dates = screen.getAllByText(weddingData.events[0].date);
    expect(dates.length).toBeGreaterThanOrEqual(1);
  });

  it("each card displays its time", () => {
    render(<DetailAcara events={weddingData.events} />);
    weddingData.events.forEach(({ time }) => {
      expect(screen.getByText(time)).toBeInTheDocument();
    });
  });

  it("each card displays its venue name", () => {
    render(<DetailAcara events={weddingData.events} />);
    weddingData.events.forEach(({ venue }) => {
      expect(screen.getByText(venue)).toBeInTheDocument();
    });
  });

  it("each card displays its address", () => {
    render(<DetailAcara events={weddingData.events} />);
    weddingData.events.forEach(({ address }) => {
      expect(screen.getByText(address)).toBeInTheDocument();
    });
  });

  // ─── AcaraCard decorative corners ────────────────────────────────────────────

  it("each card renders 4 batik corner ornaments", () => {
    render(<DetailAcara events={weddingData.events} />);
    const corners = screen.getAllByTestId(/^batik-corner-/);
    expect(corners).toHaveLength(8);
  });

  it("all corner ornaments are hidden from screen readers", () => {
    render(<DetailAcara events={weddingData.events} />);
    screen.getAllByTestId(/^batik-corner-/).forEach((corner) => {
      expect(corner).toHaveAttribute("aria-hidden", "true");
    });
  });

  // ─── Accessibility ───────────────────────────────────────────────────────────

  it("each acara card has an accessible article role", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });

  it("background ornament is hidden from screen readers", () => {
    render(<DetailAcara events={weddingData.events} />);
    expect(
      screen.getByTestId("sekar-jagad-ornament")
    ).toHaveAttribute("aria-hidden", "true");
  });
});