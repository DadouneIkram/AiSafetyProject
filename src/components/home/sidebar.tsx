import { Link, useLocation } from "react-router";
import { useAppDispatch, useAppSelector } from "../../hooks/store";
import { clearUserProfile } from "../../features/user-profile/userProfileSlice";
import { clearAuthState } from "../../features/auth/authSlice";

const links = [
  {
    icon: "/src/assets/images/home/dashboard.svg",
    label: "Dashboard",
    href: "/home",
  },
  {
    icon: "/src/assets/images/home/add-camera.svg",
    label: "Add Camera",
    href: "/home/add-camera",
  },
  {
    icon: "/src/assets/images/home/add-worker.svg",
    label: "Add Worker",
    href: "/home/add-worker",
  },
  {
    icon: "/src/assets/images/home/features.svg",
    label: "Features",
    href: "/home/features",
  },
  {
    icon: "/src/assets/images/home/settings.svg",
    label: "Settings",
    href: "/home/settings",
  },
];

const SideBar = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { firstName, lastName, profilePic, email } = useAppSelector(
    (state) => state.userProfile
  );

  const handleLogout = () => {
    dispatch(clearUserProfile());
    dispatch(clearAuthState());
  };

  return (
    <aside className="bg-transparentBlue min-w-[266px] h-fit min-h-svh sticky top-0 border-r border-[#B8C0DD] p-6 flex flex-col gap-y-21">
      <div className="w-full flex items-center gap-x-3">
        <img
          src={profilePic}
          alt="profile picture"
          className="w-11.5 aspect-square rounded-full"
        />
        <div className="w-full">
          <p className="text-base leading-1 font-bold">{`${firstName} ${lastName}`}</p>
          <p className="text-sm leading-1">{email}</p>
        </div>
      </div>
      <nav className="grow w-full h-full flex flex-col">
        <ul className="flex flex-col gap-y-6 grow">
          {links.map((link) => {
            return (
              <li>
                <Link
                  className={`flex items-center gap-x-4 w-full p-4 rounded-lg duration-75 ${
                    location.pathname === link.href ? "bg-[#E6EAF5]" : ""
                  } hover:bg-[#d2d7e6]`}
                  to={link.href}>
                  <img
                    src={link.icon}
                    alt={`${link.label} icon`}
                    className="w-6 duration-75"
                  />
                  <p className="text-[#09090A]! text-base leading-1">
                    {link.label}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
        <button
          className="flex items-center gap-x-4 w-full p-4 rounded-lg duration-75 hover:bg-[#d2d7e6] mt-12 cursor-pointer"
          onClick={handleLogout}
          type="button">
          <img
            src="/src/assets/images/home/logout-icon.svg"
            alt="logout icon"
            className="w-6 duration-75"
          />
          <p className="text-[#09090A]! text-base leading-1">Logout</p>
        </button>
      </nav>
    </aside>
  );
};

export default SideBar;
