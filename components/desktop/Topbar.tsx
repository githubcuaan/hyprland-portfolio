import Clock from "@/components/desktop/Clock";
import LauncherButton from "@/components/desktop/LauncherButton";
import WorkspaceSwitcher from "@/components/desktop/WorkspaceSwitcher";

type Props = {
  activeWorkspace: number;
  onSwitchWorkspace: (workspace: number) => void;
  activeWindowTitle: string;
};

export default function Topbar({
  activeWorkspace,
  onSwitchWorkspace,
  activeWindowTitle,
}: Props) {
  return (
    <header className="topbar">
      <LauncherButton />
      <WorkspaceSwitcher
        activeWorkspace={activeWorkspace}
        onSwitchWorkspace={onSwitchWorkspace}
      />
      <span className="topbar__title" title={activeWindowTitle}>
        {activeWindowTitle}
      </span>
      <Clock />
    </header>
  );
}
