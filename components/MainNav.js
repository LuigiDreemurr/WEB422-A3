import Link from "next/link";
import {Container, Nav, Navbar, NavDropdown} from 'react-bootstrap';

export default function MainNav({children})
{
    return (
    <>
        <Navbar fixed="top" bg="dark" data-bs-theme="dark">
            <Container>
              <Navbar.Brand as={Link} href="/">MATT Swanson</Navbar.Brand>
                <Nav className="me-auto">
                {/*<Nav.Link as={Link} href="/">Books</Nav.Link>*/}
                <Nav.Link as={Link} href="/about">About</Nav.Link>
                <Nav.Link as={Link} href="/favourites">Favourites</Nav.Link>
              </Nav>
            </Container>
        </Navbar>
    </>);
}