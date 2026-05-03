import {
  LuBriefcaseBusiness,
  LuFileUser,
  LuLayoutDashboard,
  LuScrollText,
  LuSearch,
  LuSettings,
} from "react-icons/lu";
import Navbar from "./Navbar";
import ActiveLink from "./ui/ActiveLink";

const Sidebar = ({ children }) => {
  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        {/* Navbar */}
        <Navbar />
        {/* Page content here */}
        <main className="p-4">{children}</main>
      </div>

      <aside className="drawer-side is-drawer-close:overflow-visible border-r border-r-white/10">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <div className="flex min-h-full flex-col items-start bg-dark-300 is-drawer-close:w-14 is-drawer-open:w-64">
          {/* Sidebar content here */}
          <div className="p-2">
            <div className="max-sm:hidden flex items-center gap-2 px-3 py-2">
              <img
                src="/assets/kareersync_logo.svg"
                alt="KareerSync Logo"
                className="w-8"
              />
              <h1 className="is-drawer-close:hidden text-2xl font-bold font-space-grotesk uppercase">
                Kareer<span className="text-main">Sync</span>
              </h1>
            </div>
            <label className="sm:hidden input bg-dark-200">
              <LuSearch className="h-[1em] opacity-50" />
              <input type="search" className="grow" placeholder="Search" />
              <kbd className="kbd kbd-sm bg-dark-300">⌘</kbd>
              <kbd className="kbd kbd-sm bg-dark-300">K</kbd>
            </label>
          </div>
          <ul className="menu w-full grow">
            {/* List item */}
            <li>
              <ActiveLink
                href="/dashboard"
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Dashboard"
              >
                {/* Home icon */}
                <LuLayoutDashboard className="my-1.5 inline-block size-4" />
                <span className="is-drawer-close:hidden">Dashboard</span>
              </ActiveLink>
            </li>
            <li>
              <ActiveLink
                href="/dashboard/resume"
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Resume"
              >
                {/* Home icon */}
                <LuFileUser className="my-1.5 inline-block size-4" />
                <span className="is-drawer-close:hidden">Resume</span>
              </ActiveLink>
            </li>
            <li>
              <ActiveLink
                href="/dashboard/proposal"
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Proposal"
              >
                {/* Home icon */}
                <LuScrollText className="my-1.5 inline-block size-4" />
                <span className="is-drawer-close:hidden">Proposal</span>
              </ActiveLink>
            </li>
            <li>
              <ActiveLink
                href="/dashboard/projects"
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Projects"
              >
                {/* Home icon */}
                <LuBriefcaseBusiness className="my-1.5 inline-block size-4" />
                <span className="is-drawer-close:hidden">Projects</span>
              </ActiveLink>
            </li>

            {/* List item */}
            <li>
              <ActiveLink
                href="/dashboard/settings"
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Settings"
              >
                {/* Settings icon */}
                <LuSettings className="my-1.5 inline-block size-4" />
                <span className="is-drawer-close:hidden">Settings</span>
              </ActiveLink>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
