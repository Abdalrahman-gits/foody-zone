import { NavLink } from "react-router-dom";

function NavButton({ to, children }: { to: string; children: string }) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `${isActive ? "bg-red-600 px-5 text-stone-300" : "bg-red-500 hover:bg-red-600"} cursor-pointer rounded-sm px-3 py-1 text-sm text-stone-200 duration-300`
        }
      >
        {children}
      </NavLink>
    </li>
  );
}

export default NavButton;
