"use client";

import Topbar from "@/components/desktop/Topbar";
import { useState } from "react";

export default function Desktop() {
  const [activeWorkspaces, setActiveWorkspaces] = useState(1);

  return (
    <main className="desktop">
      <Topbar
        activeWorkspace={activeWorkspaces}
        onSwitchWorkspace={setActiveWorkspaces}
        activeWindowTitle="Desktop"
      />
      <section className="workspace__empty">
        <p>workspaces {activeWorkspaces}</p>
      </section>
    </main>
  );
}
