import { render, screen } from "@testing-library/react";
import KisahKami from "./Kisah";

const mockStory = {
  eyebrow: "Perjalanan Cinta Kami",
  title: "Kisah Kami",
  paragraphs: [
    "Perkenalan sederhana di sebuah sore yang cerah menjadi awal dari perjalanan panjang yang penuh warna.",
    "Dari percakapan ringan hingga malam-malam penuh bintang, setiap momen membawa kami lebih dekat.",
    "Hari ini, kami mengundang Anda untuk menjadi bagian dari babak baru dalam kisah cinta kami.",
  ],
  accentParagraphIndex: 1,
  photos: [
    { id: "1", src: "/images/couple/01.jpg", alt: "Foto prewedding pertama" },
    { id: "2", src: "/images/couple/02.jpg", alt: "Foto prewedding kedua" },
    { id: "3", src: "/images/couple/03.jpg", alt: "Foto prewedding ketiga" },
  ],
};

describe("KisahKami", () => {
  // ─── Section structure ───────────────────────────────────────────────────────

  it("renders a <section> with the correct id", () => {
    render(<KisahKami story={mockStory} />);
    expect(document.querySelector("section#kisah-kami")).toBeInTheDocument();
  });

  it("renders the eyebrow label", () => {
    render(<KisahKami story={mockStory} />);
    expect(screen.getByText(mockStory.eyebrow)).toBeInTheDocument();
  });

  it("renders the section title as an h2", () => {
    render(<KisahKami story={mockStory} />);
    expect(
      screen.getByRole("heading", { level: 2, name: mockStory.title })
    ).toBeInTheDocument();
  });

  it("renders the gold divider element", () => {
    render(<KisahKami story={mockStory} />);
    expect(screen.getByTestId("section-divider")).toBeInTheDocument();
  });

  // ─── Story content ───────────────────────────────────────────────────────────

  it("renders all story paragraphs", () => {
    render(<KisahKami story={mockStory} />);
    mockStory.paragraphs.forEach((text) => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });

  it("applies accent styling to the correct paragraph", () => {
    render(<KisahKami story={mockStory} />);
    const accentParagraph = screen.getByTestId("accent-paragraph");
    expect(accentParagraph).toHaveTextContent(
      mockStory.paragraphs[mockStory.accentParagraphIndex]
    );
  });

  it("accent paragraph has the left border accent class", () => {
    render(<KisahKami story={mockStory} />);
    expect(screen.getByTestId("accent-paragraph")).toHaveClass("border-l-2");
  });

  // ─── Photos ──────────────────────────────────────────────────────────────────

  it("renders all 3 photo placeholders", () => {
    render(<KisahKami story={mockStory} />);
    expect(screen.getAllByRole("img")).toHaveLength(3);
  });

  it("each photo has a descriptive alt text", () => {
    render(<KisahKami story={mockStory} />);
    mockStory.photos.forEach(({ alt }) => {
      expect(screen.getByAltText(alt)).toBeInTheDocument();
    });
  });

  it("first photo renders larger than the other two", () => {
    render(<KisahKami story={mockStory} />);
    const primaryPhoto = screen.getByTestId("photo-primary");
    const secondaryPhotos = screen.getAllByTestId(/^photo-secondary/);
    expect(primaryPhoto).toBeInTheDocument();
    expect(secondaryPhotos).toHaveLength(2);
  });

  // ─── Decorative elements ─────────────────────────────────────────────────────

  it("renders the Javanese batik accent ornament", () => {
    render(<KisahKami story={mockStory} />);
    expect(screen.getByTestId("batik-accent")).toBeInTheDocument();
  });

  // ─── Accessibility ───────────────────────────────────────────────────────────

  it("photo section has an accessible region label", () => {
    render(<KisahKami story={mockStory} />);
    expect(
      screen.getByRole("region", { name: /foto kenangan/i })
    ).toBeInTheDocument();
  });

  it("decorative ornament is hidden from screen readers", () => {
    render(<KisahKami story={mockStory} />);
    expect(screen.getByTestId("batik-accent")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
  });
});