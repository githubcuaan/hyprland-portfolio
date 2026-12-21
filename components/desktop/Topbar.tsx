import Clock from "@/components/desktop/Clock";
import LaucherButton from "@/components/desktop/LaucherButton";
import WorkspaceSwitcher from "@/components/desktop/WorkspaceSwitcher";

type Props = {
  activeWorkspace: number;
  onSwitchWorkspace: (workspaces: number) => void;
  activeWindowTitle: string;
};

export default function Topbar({
  activeWorkspace,
  onSwitchWorkspace,
  activeWindowTitle,
}: Props) {
  return (
    <header>
      <LaucherButton />
      <WorkspaceSwitcher
        activeWorkspace={activeWorkspace}
        onSwitchWorkspaces={onSwitchWorkspace}
      />
      <span className="topbar__title" title={activeWindowTitle}>
        {activeWindowTitle}
      </span>
      <Clock />
    </header>
  );
}
