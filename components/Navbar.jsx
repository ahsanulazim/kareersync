import {
  LuBell,
  LuLogOut,
  LuMenu,
  LuSearch,
  LuSettings,
  LuUser,
} from "react-icons/lu";

const Navbar = () => {
  return (
    <div className="navbar bg-dark-300 shadow-sm">
      <div className="flex-1 flex items-center gap-3">
        <label
          htmlFor="my-drawer-4"
          aria-label="open sidebar"
          className="btn btn-square btn-outline border-white/10 hover:bg-white/10"
        >
          {/* Sidebar toggle icon */}
          <LuMenu className="my-1.5 inline-block size-4" />
        </label>
        <div className="flex sm:hidden items-center gap-2 py-2">
          <img
            src="/assets/kareersync_logo.svg"
            alt="KareerSync Logo"
            className="w-8"
          />
          <h1 className="max-xs:hidden text-2xl font-bold font-space-grotesk uppercase">
            Kareer<span className="text-main">Sync</span>
          </h1>
        </div>
        <label className="max-sm:hidden input bg-dark-200">
          <LuSearch className="h-[1em] opacity-50" />
          <input type="search" className="grow" placeholder="Search" />
          <kbd className="kbd kbd-sm bg-dark-300">⌘</kbd>
          <kbd className="kbd kbd-sm bg-dark-300">K</kbd>
        </label>
      </div>
      <div className="flex-none flex items-center gap-3">
        <button className="btn btn-square btn-outline border-white/10 hover:bg-white/10">
          <LuSettings className="size-4" />
        </button>
        <button className="btn btn-square btn-outline border-white/10 hover:bg-white/10">
          <div className="indicator">
            <LuBell className="size-4" />
            <span className="indicator-item status status-success"></span>
          </div>
        </button>
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex="-1"
            className="menu dropdown-content bg-dark-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a>
                <LuUser /> Profile
                <span className="badge border-dark-300 bg-main">New</span>
              </a>
            </li>
            <li>
              <a>
                <LuSettings /> Settings
              </a>
            </li>
            <li>
              <a>
                <LuLogOut /> Logout
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
