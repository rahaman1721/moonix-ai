"use client";

import React, { useState } from "react";
import Link from "next/link";
import "./Sidebar.css";

interface SidebarProps {
  onOpenTargets?: () => void;
  onOpenVulns?: () => void;
  onOpenReports?: () => void;
  onOpenSettings?: () => void;
  onFilterTeam?: (team: "red" | "blue" | "all") => void;
}

export function Sidebar({
  onOpenTargets,
  onOpenVulns,
  onOpenReports,
  onOpenSettings,
  onFilterTeam,
}: SidebarProps) {
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleNav = (tab: string) => {
    setActiveTab(tab);
    if (tab === "dashboard") onFilterTeam?.("all");
    if (tab === "targets") onOpenTargets?.();
    if (tab === "wanda") onFilterTeam?.("red");
    if (tab === "vision") onFilterTeam?.("blue");
    if (tab === "vulns") onOpenVulns?.();
    if (tab === "reports") onOpenReports?.();
    if (tab === "settings") onOpenSettings?.();
  };

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute", display: "none" }} aria-hidden="true">
        <defs>
          <symbol id="i-grid" viewBox="0 0 16 16">
            <rect x="2" y="2" width="5" height="5" rx="1" />
            <rect x="9" y="2" width="5" height="5" rx="1" />
            <rect x="2" y="9" width="5" height="5" rx="1" />
            <rect x="9" y="9" width="5" height="5" rx="1" />
          </symbol>
          <symbol id="i-target" viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="6" />
            <circle cx="8" cy="8" r="2.5" />
          </symbol>
          <symbol id="i-matrix" viewBox="0 0 16 16">
            <path d="M2 5h12M2 8h12M2 11h12M6 2v12M10 2v12" />
          </symbol>
          <symbol id="i-doc" viewBox="0 0 16 16">
            <path d="M4 2h5l3 3v9H4z" />
            <path d="M9 2v3h3M6 8h4M6 11h4" />
          </symbol>
          <symbol id="i-gear" viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="2.2" />
            <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4" />
          </symbol>
        </defs>
      </svg>

      <aside className="sb">
        <div className="sb-brand">
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <circle cx="15" cy="15" r="14" fill="#14171c" stroke="#353b45" />
            <path d="M17 7A8.5 8.5 0 1 0 17 23A6.5 6.5 0 1 1 17 7Z" fill="#e7e9ec" />
          </svg>
          <div>
            <b>MOONIX</b>
            <span>Cyber defence platform</span>
          </div>
        </div>

        <nav aria-label="Main">
          <ul className="sb-group">
            <li>
              <button
                type="button"
                className="sb-link"
                aria-current={activeTab === "dashboard" ? "page" : undefined}
                onClick={() => handleNav("dashboard")}
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
                  <use href="#i-grid" />
                </svg>
                Dashboard
              </button>
            </li>
            <li>
              <button
                type="button"
                className="sb-link"
                aria-current={activeTab === "targets" ? "page" : undefined}
                onClick={() => handleNav("targets")}
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
                  <use href="#i-target" />
                </svg>
                Targets
              </button>
            </li>
          </ul>

          <ul className="sb-group">
            <li>
              <button
                type="button"
                className="sb-link red"
                aria-current={activeTab === "wanda" ? "page" : undefined}
                onClick={() => handleNav("wanda")}
              >
                <span className="team-dot" />
                Wanda (Red)
                <span className="tag" title="Active agents">4</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="sb-link blue"
                aria-current={activeTab === "vision" ? "page" : undefined}
                onClick={() => handleNav("vision")}
              >
                <span className="team-dot" />
                Vision (Blue)
                <span className="tag" title="Active agents">5</span>
              </button>
            </li>
          </ul>

          <ul className="sb-group">
            <li>
              <button
                type="button"
                className="sb-link"
                aria-current={activeTab === "vulns" ? "page" : undefined}
                onClick={() => handleNav("vulns")}
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
                  <use href="#i-matrix" />
                </svg>
                Vuln matrix
                <span className="tag" title="Open findings">6</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="sb-link"
                aria-current={activeTab === "reports" ? "page" : undefined}
                onClick={() => handleNav("reports")}
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
                  <use href="#i-doc" />
                </svg>
                Reports
              </button>
            </li>
          </ul>
        </nav>

        <div className="sb-foot">
          <button
            type="button"
            className="sb-link"
            aria-current={activeTab === "settings" ? "page" : undefined}
            onClick={() => handleNav("settings")}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
              <use href="#i-gear" />
            </svg>
            Settings
          </button>
          <div className="sb-user">
            <div className="sb-avatar">OR</div>
            <div>
              Obaidhur R.
              <small>Admin</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
