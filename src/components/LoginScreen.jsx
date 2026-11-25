import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import siteConfig from "../config/siteConfig";

// Checks the name and password against siteConfig.login (exact, case-sensitive match).
export default function LoginScreen({ onUnlock }) {
  const login = siteConfig.login;
  const [nameInput, setNameInput] = useState("");
  const [passInput, setPassInput] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const [leaving, setLeaving] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (leaving) return;

    if (nameInput === login.name && passInput === login.password) {
      setError(false);
      setLeaving(true);
      // wait for the exit animation, then show the welcome popup
      setTimeout(onUnlock, 600);
    } else {
      setError(true);
      setShake(true);
    }
  }

  function typing(setter) {
    return (e) => {
      setter(e.target.value);
      if (error) setError(false);
    };
  }

  return (
    <div className="center-screen">
      <section className={`popup login-window ${leaving ? "leaving" : ""}`} aria-labelledby="login-title">
        <div className="titlebar">
          <span className="dots"><i /><i /><i /></span>
          <span className="titlebar-text">login.exe</span>
        </div>

        <div
          className={`popup-body ${shake ? "shake" : ""}`}
          onAnimationEnd={() => setShake(false)}
        >
          <p className="mono small">&gt; a little something is waiting…</p>
          <h1 id="login-title" className="display login-title">{login.title}</h1>
          <p className="greeting">{login.subtitle}</p>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="login-name">Name</label>
              <input
                id="login-name"
                type="text"
                value={nameInput}
                onChange={typing(setNameInput)}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
              />
            </div>

            <div className="field">
              <label htmlFor="login-pass">Password</label>
              <div className="pass-wrap">
                <input
                  id="login-pass"
                  type={showPass ? "text" : "password"}
                  value={passInput}
                  onChange={typing(setPassInput)}
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                />
                <button
                  type="button"
                  className="pass-toggle"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="login-error" role="alert">{login.errorMessage}</p>
            )}

            <button type="submit" className="btn login-submit">{login.buttonLabel}</button>
          </form>
        </div>
      </section>
    </div>
  );
}