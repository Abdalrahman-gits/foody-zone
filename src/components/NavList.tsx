import NavButton from "./NavButton";

const Links = [
  { to: "/", title: "All" },
  { to: "/breakfast", title: "Breakfast" },
  { to: "/lunch", title: "Lunch" },
  { to: "/dinner", title: "Dinner" },
];

function NavList() {
  return (
    <ul className="mt-5 flex justify-center gap-2.5 sm:mt-10">
      {Links.map((link) => (
        <NavButton key={link.title} to={link.to}>
          {link.title}
        </NavButton>
      ))}
    </ul>
  );
}

export default NavList;
