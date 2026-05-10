import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "gerente" | "jefe_bodega" | "jefe_produccion" | "operario";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const DEMO_PASSWORDS: Record<string, string> = {
  "gerente@cafequipe.co": "Gerente@2024",
  "bodega@cafequipe.co": "Bodega#456",
  "produccion@cafequipe.co": "Prod$789",
  "operario@cafequipe.co": "Op3rario!",
};

const DEMO_USERS: Record<string, User> = {
  "gerente@cafequipe.co": { id: "1", name: "Carolina Mora", email: "gerente@cafequipe.co", role: "gerente" },
  "bodega@cafequipe.co": { id: "2", name: "Andrés Rojas", email: "bodega@cafequipe.co", role: "jefe_bodega" },
  "produccion@cafequipe.co": { id: "3", name: "Luisa Méndez", email: "produccion@cafequipe.co", role: "jefe_produccion" },
  "operario@cafequipe.co": { id: "4", name: "Jorge Pérez", email: "operario@cafequipe.co", role: "operario" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = localStorage.getItem("syncra.user");
    if (raw) {
      try { setUser(JSON.parse(raw)); } catch {}
    }
  }, []);

  const login = async (email: string, password: string) => {
    const key = email.toLowerCase().trim();
    const found = DEMO_USERS[key];
    if (!found || DEMO_PASSWORDS[key] !== password) throw new Error("Credenciales inválidas");
    setUser(found);
    localStorage.setItem("syncra.user", JSON.stringify(found));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("syncra.user");
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export const ROLE_LABELS: Record<Role, string> = {
  gerente: "Gerente",
  jefe_bodega: "Jefe de Bodega",
  jefe_produccion: "Jefe de Producción",
  operario: "Operario",
};
