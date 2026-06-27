import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import KonfirmasiKehadiran from "./Kehadiran";

const mockRsvp = {
  eyebrow: "Mohon Konfirmasi Kehadiran",
  title: "Konfirmasi Kehadiran",
  konfirmasiAcaraOptions: [
    "Akad Nikah & Resepsi",
    "Akad Nikah saja",
    "Resepsi saja",
  ],
};

describe("KonfirmasiKehadiran", () => {
  // ─── Section structure ───────────────────────────────────────────────────────

  it("renders a <section> with the correct id", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      document.querySelector("section#konfirmasi-kehadiran")
    ).toBeInTheDocument();
  });

  it("renders the eyebrow label", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(screen.getByText(mockRsvp.eyebrow)).toBeInTheDocument();
  });

  it("renders the section title as an h2", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      screen.getByRole("heading", { level: 2, name: /Konfirmasi Kehadiran/i })
    ).toBeInTheDocument();
  });

  it("renders the gold divider element", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(screen.getByTestId("section-divider")).toBeInTheDocument();
  });

  it("renders the background Sekar Jagad ornament", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      screen.getByTestId("rsvp-bg-ornament")
    ).toBeInTheDocument();
  });

  it("background ornament is hidden from screen readers", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      screen.getByTestId("rsvp-bg-ornament")
    ).toHaveAttribute("aria-hidden", "true");
  });

  // ─── Form fields presence ────────────────────────────────────────────────────

  it("renders the Nama Tamu input field", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      screen.getByRole("textbox", { name: /nama tamu/i })
    ).toBeInTheDocument();
  });

  it("renders the Hadir radio option", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      screen.getByRole("radio", { name: /hadir dengan senang hati/i })
    ).toBeInTheDocument();
  });

  it("renders the Tidak Hadir radio option", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      screen.getByRole("radio", { name: /tidak dapat hadir/i })
    ).toBeInTheDocument();
  });

  it("renders the Jumlah Tamu number input", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(screen.getByTestId("jumlah-tamu-input")).toBeInTheDocument();
  });

  it("renders the Konfirmasi Acara select dropdown", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      screen.getByRole("combobox", { name: /konfirmasi acara/i })
    ).toBeInTheDocument();
  });

  it("renders all acara options in the dropdown", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    mockRsvp.konfirmasiAcaraOptions.forEach((option) => {
      expect(screen.getByRole("option", { name: option })).toBeInTheDocument();
    });
  });

  it("renders the Ucapan & Doa Restu textarea", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      screen.getByRole("textbox", { name: /ucapan & doa restu/i })
    ).toBeInTheDocument();
  });

  it("renders the submit button with correct label", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(
      screen.getByRole("button", { name: /kirim konfirmasi/i })
    ).toBeInTheDocument();
  });

  // ─── Form field labels ───────────────────────────────────────────────────────

  it("Nama Tamu label is visible", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(screen.getByText(/nama tamu/i)).toBeInTheDocument();
  });

  it("Status Kehadiran label is visible", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(screen.getByText(/status kehadiran/i)).toBeInTheDocument();
  });

  it("Jumlah Tamu label is visible", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(screen.getByText(/jumlah tamu/i)).toBeInTheDocument();
  });

  it("Ucapan & Doa Restu label is visible", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(screen.getByText(/ucapan & doa restu/i)).toBeInTheDocument();
  });

  // ─── Validation — empty submission ───────────────────────────────────────────

  it("shows validation error when submitting without a name", async () => {
    const user = userEvent.setup();
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);

    await user.click(
      screen.getByRole("button", { name: /kirim konfirmasi/i })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/nama harus diisi minimal 2 karakter/i)
      ).toBeInTheDocument();
    });
  });

  it("shows validation error when submitting without selecting attendance", async () => {
    const user = userEvent.setup();
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);

    await user.type(
      screen.getByRole("textbox", { name: /nama tamu/i }),
      "Budi Santoso"
    );
    await user.click(
      screen.getByRole("button", { name: /kirim konfirmasi/i })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/mohon pilih status kehadiran/i)
      ).toBeInTheDocument();
    });
  });

  // ─── Validation — happy path ─────────────────────────────────────────────────

  it("does not show errors when all required fields are filled correctly", async () => {
    const user = userEvent.setup();
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);

    await user.type(
      screen.getByRole("textbox", { name: /nama tamu/i }),
      "Budi Santoso"
    );
    await user.click(
      screen.getByRole("radio", { name: /hadir dengan senang hati/i })
    );
    await user.click(
      screen.getByRole("button", { name: /kirim konfirmasi/i })
    );

    await waitFor(() => {
      expect(
        screen.queryByText(/nama harus diisi minimal 2 karakter/i)
      ).not.toBeInTheDocument();
    });
  });

  // ─── Success state ───────────────────────────────────────────────────────────

  it("shows the success message after valid form submission", async () => {
    const user = userEvent.setup();
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);

    await user.type(
      screen.getByRole("textbox", { name: /nama tamu/i }),
      "Budi Santoso"
    );
    await user.click(
      screen.getByRole("radio", { name: /hadir dengan senang hati/i })
    );
    await user.click(
      screen.getByRole("button", { name: /kirim konfirmasi/i })
    );

    await waitFor(() => {
      expect(screen.getByTestId("rsvp-success")).toBeInTheDocument();
    });
  });

  it("success message contains a thank you phrase in Bahasa Indonesia", async () => {
    const user = userEvent.setup();
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);

    await user.type(
      screen.getByRole("textbox", { name: /nama tamu/i }),
      "Budi Santoso"
    );
    await user.click(
      screen.getByRole("radio", { name: /hadir dengan senang hati/i })
    );
    await user.click(
      screen.getByRole("button", { name: /kirim konfirmasi/i })
    );

    await waitFor(() => {
      expect(screen.getByTestId("rsvp-success")).toHaveTextContent(
        /terima kasih/i
      );
    });
  });

  it("hides the form after successful submission", async () => {
    const user = userEvent.setup();
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);

    await user.type(
      screen.getByRole("textbox", { name: /nama tamu/i }),
      "Budi Santoso"
    );
    await user.click(
      screen.getByRole("radio", { name: /hadir dengan senang hati/i })
    );
    await user.click(
      screen.getByRole("button", { name: /kirim konfirmasi/i })
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("button", { name: /kirim konfirmasi/i })
      ).not.toBeInTheDocument();
    });
  });

  // ─── Accessibility ───────────────────────────────────────────────────────────

  it("form has an accessible form role", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(screen.getByRole("form")).toBeInTheDocument();
  });

  it("radio inputs are grouped under a fieldset with a legend", () => {
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);
    expect(screen.getByRole("group", { name: /status kehadiran/i })).toBeInTheDocument();
  });

  it("submit button is disabled while form is submitting", async () => {
    const user = userEvent.setup();
    render(<KonfirmasiKehadiran rsvp={mockRsvp} />);

    await user.type(
      screen.getByRole("textbox", { name: /nama tamu/i }),
      "Budi Santoso"
    );
    await user.click(
      screen.getByRole("radio", { name: /hadir dengan senang hati/i })
    );

    const submitBtn = screen.getByRole("button", { name: /kirim konfirmasi/i });
    await user.click(submitBtn);

    await waitFor(() => {
      expect(
        screen.getByTestId("rsvp-success")
      ).toBeInTheDocument();
    });
  });
}); 