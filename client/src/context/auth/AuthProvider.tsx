import { FC, PropsWithChildren, useCallback, useState } from "react";
import { AuthContext } from "./AuthContext";
import { User } from "../../utils/types";


const AuthProvider: FC<PropsWithChildren> = ({ children }) => {

  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = window.localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(
    window.localStorage.getItem("token")
  );

  const [isAuthenticated, setAuthenticated] = useState<boolean>(() => {
    const stored = window.localStorage.getItem("isAuthenticated");
    return stored === "true";
  });

  const logUser = ({ user, token }: { user: User; token: string }) => {
    setToken(token);
    setUser({ ...user });
    setAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token || "");
    localStorage.setItem("isAuthenticated", "true");
  };

  const updateUser = useCallback((newUser: User, newToken?: string) => {
    setUser({ ...newUser });
    localStorage.setItem("user", JSON.stringify(newUser));
    if (newToken) {
      setToken(newToken);
      localStorage.setItem("token", newToken);
    }
  }, []);

  const logOut = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("isAuthenticated");
    setUser(null);
    setToken("");
    setAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ token, isAuthenticated, user, logUser, updateUser, logOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
