
type NavbarProps = {
  logo: string;
  links: string[];
};

export default function Navbar({ logo, links }: NavbarProps) {
  return (
    <nav>
      <h2>{logo}</h2>

      <ul>
      </ul>
    </nav>
  );
}
