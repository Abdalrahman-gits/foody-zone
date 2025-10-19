import { NavLink } from "react-router";

function Logo() {
  return (
    <h1 className="text-3xl font-semibold">
      <NavLink to="/">
        F<span className="text-red-600">oo</span>dy z
        <span className="text-red-600">o</span>ne
      </NavLink>
    </h1>
  );
}

export default Logo;
