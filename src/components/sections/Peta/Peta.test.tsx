import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PetaLokasi from "./Peta";

const mockLocation = {
  eyebrow: "Temukan Kami Di Sini",
  title: "Peta Lokasi",
  venueName: "The Glasshouse Venue",
  venueAddress: "Jl. Sudirman No. 88, Jakarta",
  mapEmbedUrl: "https://maps.google.com/embed?q=The+Glasshouse+Jakarta",
  googleMapsUrl: "https://maps.google.com/?q=The+Glasshouse+Jakarta",
};

const mockLocationNoEmbed = {
  ...mockLocation,
  mapEmbedUrl: "",
};

describe("PetaLokasi", () => {
  // ─── Section structure ───────────────────────────────────────────────────────

  it("renders a <section> with the correct id", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(
      document.querySelector("section#peta-lokasi")
    ).toBeInTheDocument();
  });

  it("renders the eyebrow label", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(screen.getByText(mockLocation.eyebrow)).toBeInTheDocument();
  });

  it("renders the section title as an h2", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(
      screen.getByRole("heading", { level: 2, name: /Peta Lokasi/i })
    ).toBeInTheDocument();
  });

  it("renders the gold divider element", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(screen.getByTestId("section-divider")).toBeInTheDocument();
  });

  // ─── Venue info ──────────────────────────────────────────────────────────────

  it("renders the venue name", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(screen.getByText(mockLocation.venueName)).toBeInTheDocument();
  });

  it("renders the venue address", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(screen.getByText(mockLocation.venueAddress)).toBeInTheDocument();
  });

  // ─── Map embed — with URL ────────────────────────────────────────────────────

  it("renders an iframe when mapEmbedUrl is provided", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(screen.getByTestId("map-iframe")).toBeInTheDocument();
  });

  it("iframe src matches the mapEmbedUrl prop", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(screen.getByTestId("map-iframe")).toHaveAttribute(
      "src",
      mockLocation.mapEmbedUrl
    );
  });

  it("iframe has a descriptive title for accessibility", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(screen.getByTestId("map-iframe")).toHaveAttribute(
      "title",
      expect.stringContaining(mockLocation.venueName)
    );
  });

  // ─── Map embed — without URL (fallback) ──────────────────────────────────────

  it("renders the map placeholder when mapEmbedUrl is empty", () => {
    render(<PetaLokasi location={mockLocationNoEmbed} />);
    expect(screen.getByTestId("map-placeholder")).toBeInTheDocument();
  });

  it("does not render an iframe when mapEmbedUrl is empty", () => {
    render(<PetaLokasi location={mockLocationNoEmbed} />);
    expect(screen.queryByTestId("map-iframe")).not.toBeInTheDocument();
  });

  it("placeholder displays the venue name", () => {
    render(<PetaLokasi location={mockLocationNoEmbed} />);
    expect(
      screen.getByTestId("map-placeholder")
    ).toHaveTextContent(mockLocation.venueName);
  });

  // ─── Google Maps CTA ─────────────────────────────────────────────────────────

  it("renders the open in Google Maps button", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(
      screen.getByRole("link", { name: /buka di google maps/i })
    ).toBeInTheDocument();
  });

  it("Google Maps link points to the correct URL", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(
      screen.getByRole("link", { name: /buka di google maps/i })
    ).toHaveAttribute("href", mockLocation.googleMapsUrl);
  });

  it("Google Maps link opens in a new tab", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(
      screen.getByRole("link", { name: /buka di google maps/i })
    ).toHaveAttribute("target", "_blank");
  });

  it("Google Maps link has rel noopener noreferrer for security", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(
      screen.getByRole("link", { name: /buka di google maps/i })
    ).toHaveAttribute("rel", "noopener noreferrer");
  });

  // ─── Accessibility ───────────────────────────────────────────────────────────

  it("map container has an accessible region label", () => {
    render(<PetaLokasi location={mockLocation} />);
    expect(
      screen.getByRole("region", { name: /peta lokasi venue/i })
    ).toBeInTheDocument();
  });

  it("location pin icon is hidden from screen readers", () => {
    render(<PetaLokasi location={mockLocationNoEmbed} />);
    expect(screen.getByTestId("location-pin-icon")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
  });
});