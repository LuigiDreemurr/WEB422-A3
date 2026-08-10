import Link from "next/link";
import MainNav from "@/components/MainNav"
import {Container, Nav, Navbar, NavDropdown} from 'react-bootstrap';

export default function Layout({children})
{
    return (
    <>
        <MainNav />
        <br />
        <br />
        <Container>{children}</Container>
    </>);
}