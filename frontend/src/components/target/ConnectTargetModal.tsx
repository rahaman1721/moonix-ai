import { useEffect, useId, useRef, useState, type DragEvent, type KeyboardEvent, type ReactNode } from "react";
import "./ConnectTargetModal.css";

export type Target =
  | { type: "web"; url: string }
  | { type: "app"; file: File }
  | { type: "api"; url: string; authHeader?: string }
  | { type: "repo"; url: string };

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (target: Target) => void;
};

type Key = Target["type"];

const TABS: { key: Key; label: string; icon: ReactNode }[] = [
  {
    key: "web",
    label: "Website",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="8" cy="8" r="6" />
        <path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12" />
      </svg>
    ),
  },
  {
    key: "app",
    label: "Mobile app",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="4.5" y="1.5" width="7" height="13" rx="1.5" />
        <path d="M7 12.5h2" />
      </svg>
    ),
  },
  {
    key: "api",
    label: "API",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5" />
      </svg>
    ),
  },
  {
    key: "repo",
    label: "Repository",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <circle cx="4.5" cy="3.5" r="1.5" />
        <circle cx="4.5" cy="12.5" r="1.5" />
        <circle cx="11.5" cy="6" r="1.5" />
        <path d="M4.5 5v6M11.5 7.5c0 2.5-7 1.5-7 3.5" />
      </svg>
    ),
  },
];

function isUrl(v: string, githubOnly = false) {
  try {
    const u = new URL(v.trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    if (!githubOnly) return true;
    return u.hostname === "github.com" && u.pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return false;
  }
}

export default function ConnectTargetModal({ open, onClose, onSubmit }: Props) {
  const uid = useId();
  const [tab, setTab] = useState<Key>("web");
  const [webUrl, setWebUrl] = useState("");
  const [apiUrl, setApiUrl] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [authorized, setAuthorized] = useState(false);
  const [dragging, setDragging] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Record<Key, HTMLButtonElement | null>>({ web: null, app: null, api: null, repo: null });
  const firstFocus = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    firstFocus.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const valid: Record<Key, boolean> = {
    web: isUrl(webUrl),
    api: isUrl(apiUrl),
    repo: isUrl(repoUrl, true),
    app: !!file,
  };
  const canStart = valid[tab] && authorized;

  const showErr = (k: Key, value: string) => !!touched[k] && value.length > 0 && !valid[k];
  const touch = (k: Key) => setTouched((t) => ({ ...t, [k]: true }));

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    const next = TABS[(i + delta + TABS.length) % TABS.length].key;
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  const pickFile = (f?: File) => {
    if (!f) return;
    if (!/\.(apk|ipa|zip)$/i.test(f.name)) {
      setFile(null);
      setFileError("That file type isn't supported. Use an APK, IPA or ZIP file.");
      return;
    }
    setFileError("");
    setFile(f);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files[0]);
  };

  const submit = () => {
    if (!canStart) return;
    if (tab === "web") onSubmit({ type: "web", url: webUrl.trim() });
    if (tab === "api") onSubmit({ type: "api", url: apiUrl.trim(), authHeader: apiKey.trim() || undefined });
    if (tab === "repo") onSubmit({ type: "repo", url: repoUrl.trim() });
    if (tab === "app" && file) onSubmit({ type: "app", file });
  };

  const useLocalhost = () => {
    setTab("web");
    setWebUrl("http://localhost:3000");
  };

  return (
    <div className="ctm-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ctm" role="dialog" aria-modal="true" aria-labelledby={`${uid}-title`}>
        <header className="ctm-header">
          <div>
            <h1 id={`${uid}-title`}>Connect a target</h1>
            <p>Choose what you want to test and where it lives.</p>
          </div>
          <button className="ctm-close" onClick={onClose} aria-label="Close dialog">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </header>

        <div className="ctm-body">
          <div className="ctm-tabs" role="tablist" aria-label="Target type">
            {TABS.map((t, i) => (
              <button
                key={t.key}
                ref={(el) => {
                  tabRefs.current[t.key] = el;
                  if (i === 0) firstFocus.current = el;
                }}
                role="tab"
                id={`${uid}-tab-${t.key}`}
                aria-selected={tab === t.key}
                aria-controls={`${uid}-panel-${t.key}`}
                tabIndex={tab === t.key ? 0 : -1}
                className="ctm-tab"
                onClick={() => setTab(t.key)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          <section className="ctm-panel" role="tabpanel" id={`${uid}-panel-${tab}`} aria-labelledby={`${uid}-tab-${tab}`}>
            {tab === "web" && (
              <div className="ctm-field">
                <label className="ctm-label" htmlFor={`${uid}-web`}>Website address</label>
                <input
                  id={`${uid}-web`}
                  className="ctm-input mono"
                  value={webUrl}
                  onChange={(e) => setWebUrl(e.target.value)}
                  onBlur={() => touch("web")}
                  aria-invalid={showErr("web", webUrl)}
                  placeholder="https://staging.example.com"
                  inputMode="url"
                  autoComplete="off"
                  spellCheck={false}
                />
                {showErr("web", webUrl) && (
                  <p className="ctm-err" role="alert">Enter a full address, for example https://staging.example.com</p>
                )}
                <p className="ctm-hint">Include https://. We scan the pages we can reach without signing in.</p>
              </div>
            )}

            {tab === "app" && (
              <div className="ctm-field">
                <span className="ctm-label">App file</span>
                <input ref={fileRef} type="file" accept=".apk,.ipa,.zip" hidden onChange={(e) => pickFile(e.target.files?.[0])} />
                <button
                  type="button"
                  className={`ctm-drop${dragging ? " over" : ""}`}
                  onClick={() => fileRef.current?.click()}
                  onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragOver={(e) => e.preventDefault()}
                  onDragLeave={() => setDragging(false)}
                  onDrop={onDrop}
                >
                  {file ? (
                    <>
                      <span className="ctm-drop-name">{file.name}</span>
                      <span>{(file.size / 1048576).toFixed(1)} MB. Click to replace</span>
                    </>
                  ) : (
                    <>
                      <span className="ctm-drop-name"><strong>Choose a file</strong> or drag it here</span>
                      <span>APK, IPA or source ZIP</span>
                    </>
                  )}
                </button>
                {fileError && <p className="ctm-err" role="alert">{fileError}</p>}
              </div>
            )}

            {tab === "api" && (
              <>
                <div className="ctm-field">
                  <label className="ctm-label" htmlFor={`${uid}-api`}>API endpoint</label>
                  <input
                    id={`${uid}-api`}
                    className="ctm-input mono"
                    value={apiUrl}
                    onChange={(e) => setApiUrl(e.target.value)}
                    onBlur={() => touch("api")}
                    aria-invalid={showErr("api", apiUrl)}
                    placeholder="https://api.example.com/graphql"
                    inputMode="url"
                    autoComplete="off"
                    spellCheck={false}
                  />
                  {showErr("api", apiUrl) && (
                    <p className="ctm-err" role="alert">Enter a full endpoint, for example https://api.example.com/v1</p>
                  )}
                  <p className="ctm-hint">REST base URL or GraphQL endpoint.</p>
                </div>
                <div className="ctm-field">
                  <label className="ctm-label" htmlFor={`${uid}-key`}>
                    Authorization header <span className="ctm-opt">(optional)</span>
                  </label>
                  <input
                    id={`${uid}-key`}
                    className="ctm-input mono"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Bearer eyJ…"
                    autoComplete="off"
                    spellCheck={false}
                  />
                  <p className="ctm-hint">Use a test credential. It is only used for this scan.</p>
                </div>
              </>
            )}

            {tab === "repo" && (
              <div className="ctm-field">
                <label className="ctm-label" htmlFor={`${uid}-repo`}>Repository URL</label>
                <input
                  id={`${uid}-repo`}
                  className="ctm-input mono"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  onBlur={() => touch("repo")}
                  aria-invalid={showErr("repo", repoUrl)}
                  placeholder="https://github.com/your-org/your-repo"
                  inputMode="url"
                  autoComplete="off"
                  spellCheck={false}
                />
                {showErr("repo", repoUrl) && (
                  <p className="ctm-err" role="alert">Enter a GitHub link like https://github.com/owner/repo</p>
                )}
                <p className="ctm-hint">Public repositories only for now. Private repos need a connected GitHub account.</p>
              </div>
            )}
          </section>

          <div className="ctm-consent">
            <label className="ctm-check">
              <input type="checkbox" checked={authorized} onChange={(e) => setAuthorized(e.target.checked)} />
              <span>
                I&apos;m authorized to test this target
                <small>Only scan systems you own or have written permission to test.</small>
              </span>
            </label>
          </div>
        </div>

        <footer className="ctm-footer">
          <button type="button" className="ctm-link" onClick={useLocalhost}>Use localhost:3000 instead</button>
          <div className="ctm-actions">
            <button type="button" className="ctm-btn" onClick={onClose}>Cancel</button>
            <button type="button" className="ctm-btn primary" onClick={submit} disabled={!canStart}>Start scan</button>
          </div>
        </footer>
      </div>
    </div>
  );
}
