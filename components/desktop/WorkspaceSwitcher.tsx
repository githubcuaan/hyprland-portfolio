type Props = {
  activeWorkspace: number;
  onSwitchWorkspace: (workspace: number) => void;
};

export default function WorkspaceSwitcher({
  activeWorkspace,
  onSwitchWorkspace,
}: Props) {
  return (
    <nav className="workspace-switcher" aria-label="Workspaces">
      {[1, 2, 3, 4, 5].map((id) => (
        <button
          key={id}
          type="button"
          className="workspace-switcher__button"
          aria-label={`Workspace ${id}`}
          aria-current={id === activeWorkspace ? "true" : undefined}
          onClick={() => onSwitchWorkspace(id)}
        >
          {id}
        </button>
      ))}
    </nav>
  );
}
