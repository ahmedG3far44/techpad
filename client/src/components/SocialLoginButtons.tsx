import { useEffect, useRef, useState } from "react";
import { googleLogin } from "../utils/handlers";
import useAuth from "../context/auth/AuthContext";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: Record<string, unknown>) => void;
          renderButton: (
            parent: HTMLElement,
            options: Record<string, unknown>
          ) => void;
          prompt: () => void;
        };
      };
    };
  }
}

let gisScriptPromise: Promise<void> | null = null;

const loadGisScript = () => {
  if (gisScriptPromise) return gisScriptPromise;
  gisScriptPromise = new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Google Sign-In"));
    document.body.appendChild(script);
  });
  return gisScriptPromise;
};

interface SocialLoginButtonsProps {
  onSuccess: () => void;
}

function SocialLoginButtons({ onSuccess }: SocialLoginButtonsProps) {
  const { logUser } = useAuth();
  const [error, setError] = useState<string>("");
  const [pending, setPending] = useState<boolean>(false);
  const buttonRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) {
      setError("Google sign-in is not configured");
      return;
    }
    let cancelled = false;

    loadGisScript()
      .then(() => {
        if (cancelled || !window.google?.accounts?.id) return;

        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: async (response: { credential?: string }) => {
            if (!response?.credential) {
              setError("Google sign-in failed. Please try again.");
              return;
            }
            setPending(true);
            try {
              const data = await googleLogin(response.credential);
              logUser({ user: data.user, token: data.token });
              onSuccessRef.current();
            } catch (err) {
              setError(
                err instanceof Error ? err.message : "Google sign-in failed"
              );
            } finally {
              setPending(false);
            }
          },
        });

        if (buttonRef.current && !renderedRef.current) {
          renderedRef.current = true;
          window.google.accounts.id.renderButton(buttonRef.current, {
            type: "standard",
            shape: "rectangular",
            theme: "outline",
            text: "continue_with",
            size: "large",
            logo_alignment: "left",
            width: 400,
          });
        }
      })
      .catch(() => setError("Failed to load Google Sign-In"));

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientId]);

  if (!clientId) return null;

  return (
    <div className="w-full space-y-2">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-surface-200"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-surface-500 font-medium">
            or continue with
          </span>
        </div>
      </div>
      <div className="flex justify-center">
        {pending ? (
          <div className="w-full flex items-center justify-center py-3 border border-surface-300 rounded-lg bg-surface-50 text-surface-500 text-sm">
            Connecting with Google...
          </div>
        ) : (
          <div ref={buttonRef} className="overflow-hidden rounded-lg" />
        )}
      </div>
      {error && (
        <p role="alert" className="text-red-600 text-sm text-center">
          {error}
        </p>
      )}
    </div>
  );
}

export default SocialLoginButtons;