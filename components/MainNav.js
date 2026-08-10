import Link from "next/link";
import {Container, Nav, Navbar, NavDropdown} from 'react-bootstrap';
import { readToken, removeToken } from '@/lib/authenticate';
import { useRouter } from 'next/router';

export default function MainNav({children})
{

    let token = readToken();

    const router = useRouter();
    
    function logout() 
    {
      removeToken();
      router.push('/');
    }

    return (
    <>
        <Navbar fixed="top" bg="dark" data-bs-theme="dark">
            <Container>
              <Navbar.Brand as={Link} href="/">MATT Swanson</Navbar.Brand>
                <Nav className="me-auto">
                {/*<Nav.Link as={Link} href="/">Books</Nav.Link>*/}
                <Nav.Link as={Link} href="/about">About</Nav.Link>
                {/*!token && <Nav.Link as={Link} href="/login">Login</Nav.Link>*/}
              </Nav>
                <Nav>
                    {token &&
                    <NavDropdown title={token.userName} id="basic-nav-dropdown">
                        <NavDropdown.Item as={Link} href="/favourites">Favourites</NavDropdown.Item>
                        <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
                    </NavDropdown>
                    }
                    {!token &&
                        <Nav.Link as={Link} href="/register">Register</Nav.Link>
                    }
                </Nav>
            </Container>
        </Navbar>
    </>);
}