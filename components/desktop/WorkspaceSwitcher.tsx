type Props = {
  activeWorkspace: number;
  onSwitchWorkspaces: (workspace: number) => void;
};

export default function WorkspaceSwitcher({
  activeWorkspace,
  onSwitchWorkspaces,
}: Props) {
  return (
    <nav className="workspace-switcher" aria-label="Workspaces">
      {[1, 2, 3, 4, 5].map((id) => (
        <button
          key={id}
          type="button"
          className="workspace-switcher__button"
          aria-label={`workspace ${id}`}
          aria-current={id === activeWorkspace ? "true" : undefined}
          onClick={() => onSwitchWorkspaces(id)}
        >
          {id}
        </button>
      ))}
    </nav>
  );
}
