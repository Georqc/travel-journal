import globe from "../images/globe2.png";
export default function Header() {
  return (
    <header className="header-container">
      <nav className="nav-bar">
        <img src={globe} alt="globe logo" className="globe-logo" />
        <h1 className="logo-name">my travel journal.</h1>
      </nav>
    </header>
  );
}
