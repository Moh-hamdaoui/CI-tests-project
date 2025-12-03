import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import LoginPage from "../../src/app/auth/login/page";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

// --- Mocks ---
vi.mock("next-auth/react");
vi.mock("next/navigation");

describe("LoginPage – tests unitaires", () => {
  const mockPush = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    // Mock router
    vi.mocked(useRouter).mockReturnValue({
      push: mockPush,
    } as any);

    // Mock search params
    vi.mocked(useSearchParams).mockReturnValue({
      get: () => null,
    } as any);
  });

  const mockSignIn = (ok: boolean, url = "/", error: string | null = null) => {
    vi.mocked(signIn).mockResolvedValue({
      ok,
      error,
      status: ok ? 200 : 401,
      url: ok ? url : null,
    });
  };

  test("affiche le formulaire de connexion", () => {
    render(<LoginPage />);

    expect(screen.getByText("Connexion")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Nom d'utilisateur")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Mot de passe")).toBeInTheDocument();
    expect(screen.getByText("Se connecter")).toBeInTheDocument();
  });

  test("les champs se remplissent correctement", () => {
    render(<LoginPage />);

    const userInput = screen.getByPlaceholderText("Nom d'utilisateur");
    const passInput = screen.getByPlaceholderText("Mot de passe");

    fireEvent.change(userInput, { target: { value: "admin" } });
    fireEvent.change(passInput, { target: { value: "test" } });

    expect(userInput).toHaveValue("admin");
    expect(passInput).toHaveValue("test");
  });

  test("appel signIn avec les bons paramètres", async () => {
    mockSignIn(true);

    render(<LoginPage />);

    fireEvent.change(screen.getByPlaceholderText("Nom d'utilisateur"), {
      target: { value: "admin" },
    });
    fireEvent.change(screen.getByPlaceholderText("Mot de passe"), {
      target: { value: "test" },
    });

    fireEvent.submit(screen.getByRole("button"));

    await waitFor(() => {
      expect(signIn).toHaveBeenCalledWith("credentials", {
        redirect: false,
        username: "admin",
        password: "test",
        callbackUrl: "/",
      });
    });
  });

  test("redirection si signIn retourne ok = true", async () => {
    mockSignIn(true, "/dashboard");

    render(<LoginPage />);

    fireEvent.submit(screen.getByRole("button"));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/dashboard");
    });
  });

  test("affiche un alert si signIn échoue", async () => {
    mockSignIn(false, undefined, "CredentialsSignin");

    const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});

    render(<LoginPage />);
    fireEvent.submit(screen.getByRole("button"));

    await waitFor(() => {
      expect(alertMock).toHaveBeenCalledWith("Identifiants invalides (utilise admin / test)");
    });
  });

  test("affiche l'erreur provenant des query params", () => {
    vi.mocked(useSearchParams).mockReturnValue({
      get: (key: string) => (key === "error" ? "AccessDenied" : null),
    } as any);

    render(<LoginPage />);
    expect(screen.getByText("Erreur : AccessDenied")).toBeInTheDocument();
  });
});
