import { Container, Nav, Navbar as BootstrapNavbar } from "react-bootstrap";

export default function Navbar({ language, onToggleLanguage, t }) {
  return (
    <BootstrapNavbar expand="lg" bg="light" variant="light">
      <Container fluid>
        <BootstrapNavbar.Brand href="/">
          NextStep Career Connections
        </BootstrapNavbar.Brand>
        <button
          type="button"
          className="language-toggle"
          onClick={onToggleLanguage}
          lang={language === "en" ? "es" : "en"}
        >
          {language === "en" ? "Español" : "English"}
        </button>
        <BootstrapNavbar.Toggle
          aria-controls="primary-navbar-nav"
          label={t("Toggle navigation")}
        />
        <BootstrapNavbar.Collapse id="primary-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#about">{t("About")}</Nav.Link>
            <Nav.Link href="#services">{t("Services")}</Nav.Link>
            <Nav.Link href="#packages">{t("Packages")}</Nav.Link>
            <Nav.Link href="#contact">{t("Contact")}</Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}
