import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import GaleriFoto from "./Galeri";

const mockGallery = {
  eyebrow: "Sekilas Tentang Kami",
  title: "Galeri Foto",
  captionMain: "Dari selfie konyol hingga senja yang tenang — momen yang kami kenang selamanya",
  photos: [
    { id: "1", src: "/images/gallery/01.jpg", alt: "Pertemuan Pertama", caption: "Pertemuan Pertama" },
    { id: "2", src: "/images/gallery/02.jpg", alt: "Hari Pertunangan", caption: "Hari Pertunangan" },
    { id: "3", src: "/images/gallery/03.jpg", alt: "Prewedding Jogja", caption: "Prewedding Jogja" },
    { id: "4", src: "/images/gallery/04.jpg", alt: "Senja Berdua", caption: "Senja Berdua" },
    { id: "5", src: "/images/gallery/05.jpg", alt: "Perjalanan Kami", caption: "Perjalanan Kami" },
  ],
};

describe("GaleriFoto", () => {
  // ─── Section structure ───────────────────────────────────────────────────────

  it("renders a <section> with the correct id", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(
      document.querySelector("section#galeri-foto")
    ).toBeInTheDocument();
  });

  it("renders the eyebrow label", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(screen.getByText(mockGallery.eyebrow)).toBeInTheDocument();
  });

  it("renders the section title as an h2", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(
      screen.getByRole("heading", { level: 2, name: /Galeri Foto/i })
    ).toBeInTheDocument();
  });

  it("renders the gold divider element", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(screen.getByTestId("section-divider")).toBeInTheDocument();
  });

  it("renders the main caption below the slider", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(screen.getByText(mockGallery.captionMain)).toBeInTheDocument();
  });

  // ─── Polaroid cards ──────────────────────────────────────────────────────────

  it("renders all 5 polaroid cards", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(screen.getAllByTestId(/^polaroid-/)).toHaveLength(5);
  });

  it("each polaroid renders its photo with correct alt text", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    mockGallery.photos.forEach(({ alt }) => {
      expect(screen.getByAltText(alt)).toBeInTheDocument();
    });
  });

  it("each polaroid renders its caption", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    mockGallery.photos.forEach(({ caption }) => {
      expect(screen.getByText(caption)).toBeInTheDocument();
    });
  });

  it("polaroid cards alternate background colors between sage and gold", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    const evenPolaroid = screen.getByTestId("polaroid-2");
    expect(evenPolaroid).toHaveClass("bg-[#F5EDD9]");
  });

  // ─── Slider navigation ───────────────────────────────────────────────────────

  it("renders the previous navigation button", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(
      screen.getByRole("button", { name: /foto sebelumnya/i })
    ).toBeInTheDocument();
  });

  it("renders the next navigation button", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(
      screen.getByRole("button", { name: /foto berikutnya/i })
    ).toBeInTheDocument();
  });

  it("renders the slide counter showing current and total", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(screen.getByTestId("slide-counter")).toBeInTheDocument();
    expect(screen.getByTestId("slide-counter")).toHaveTextContent("1");
    expect(screen.getByTestId("slide-counter")).toHaveTextContent("5");
  });

  it("clicking next increments the slide counter", async () => {
    const user = userEvent.setup();
    render(<GaleriFoto gallery={mockGallery} />);

    const nextBtn = screen.getByRole("button", { name: /foto berikutnya/i });
    await user.click(nextBtn);

    expect(screen.getByTestId("slide-counter")).toHaveTextContent("2");
  });

  it("clicking previous decrements the slide counter", async () => {
    const user = userEvent.setup();
    render(<GaleriFoto gallery={mockGallery} />);

    const nextBtn = screen.getByRole("button", { name: /foto berikutnya/i });
    const prevBtn = screen.getByRole("button", { name: /foto sebelumnya/i });

    await user.click(nextBtn);
    await user.click(nextBtn);
    await user.click(prevBtn);

    expect(screen.getByTestId("slide-counter")).toHaveTextContent("2");
  });

  it("counter does not go below 1 when clicking previous at the start", async () => {
    const user = userEvent.setup();
    render(<GaleriFoto gallery={mockGallery} />);

    const prevBtn = screen.getByRole("button", { name: /foto sebelumnya/i });
    await user.click(prevBtn);

    expect(screen.getByTestId("slide-counter")).toHaveTextContent("1");
  });

  it("counter does not exceed total when clicking next at the end", async () => {
    const user = userEvent.setup();
    render(<GaleriFoto gallery={mockGallery} />);

    const nextBtn = screen.getByRole("button", { name: /foto berikutnya/i });

    // Click next 10 times — far beyond the 5 photo limit
    for (let i = 0; i < 10; i++) {
      await user.click(nextBtn);
    }

    expect(screen.getByTestId("slide-counter")).toHaveTextContent("5");
  });

  // ─── Accessibility ───────────────────────────────────────────────────────────

  it("slider track has an accessible region label", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(
      screen.getByRole("region", { name: /galeri foto pernikahan/i })
    ).toBeInTheDocument();
  });

  it("previous button is disabled at the first slide", () => {
    render(<GaleriFoto gallery={mockGallery} />);
    expect(
      screen.getByRole("button", { name: /foto sebelumnya/i })
    ).toBeDisabled();
  });

  it("next button is disabled at the last slide", async () => {
    const user = userEvent.setup();
    render(<GaleriFoto gallery={mockGallery} />);

    const nextBtn = screen.getByRole("button", { name: /foto berikutnya/i });

    for (let i = 0; i < 4; i++) {
      await user.click(nextBtn);
    }

    expect(nextBtn).toBeDisabled();
  });
})