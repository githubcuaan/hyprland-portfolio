"use client";

import Topbar from "@/components/desktop/Topbar";
import { useState } from "react";

export default function Desktop() {
  const [activeWorkspace, setActiveWorkspace] = useState(1);

  return (
    <main className="desktop">
      <Topbar
        activeWorkspace={activeWorkspace}
        onSwitchWorkspace={setActiveWorkspace}
        activeWindowTitle="Desktop"
      />
      <section
        className="workspace"
        aria-label={`Workspace ${activeWorkspace}`}
      >
        <p className="workspace__empty">
          Workspace {activeWorkspace} · Chưa có cửa sổ
        </p>
      </section>
    </main>
  );
}
