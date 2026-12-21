import Image from "next/image";
import launcherIcon from "./launcher-icon.svg";

export default function LauncherButton() {
  return (
    <button
      type="button"
      className="topbar__launcher"
      aria-label="Mở launcher"
      title="Launcher sẽ có ở giai đoạn 4"
      disabled
    >
      <Image
        aria-hidden="true"
        className="topbar__icon"
        width="18"
        height="18"
        alt=""
        src={launcherIcon}
        unoptimized
      />
      <span>Menu</span>
    </button>
  );
}
