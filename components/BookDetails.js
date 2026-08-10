import { Container, Row, Col, Button } from 'react-bootstrap'
import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';
import { useState, useEffect } from 'react';
import { addToFavourites, removeFromFavourites } from "@/lib/userData";

export default function BookDetails({ book, workId, showFavouriteBtn = true })
{

    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
    const [showAdded, setShowAdded] = useState(() => {false});//favouritesList.includes(workId));
    useEffect(() => 
        {
            setShowAdded(favouritesList?.includes(workId));
        }, [favouritesList, workId]
    );

    const favouritesClicked = async () => 
    {
        if (showAdded) 
        {
            //setFavouritesList(current => current.filter(fav => fav !== workId));
            //setShowAdded(false);
            setFavouritesList(await removeFromFavourites(workId));
        } 
        else 
        {
            //setFavouritesList(current => [...current, workId]);
            //setShowAdded(true);
            setFavouritesList(await addToFavourites(workId));
        }
    };

    return (
    <>
        <Container>
            <Row>
                <Col lg="4">
                    <img onError={(event) => 
                    {
                        event.target.onerror = null;
                        event.target.src = "https://placehold.co/400x600?text=Cover+Not+Available";
                    }}
                    className="img-fluid w-100"
                    src={`https://covers.openlibrary.org/b/id/${book?.covers?.[0]}-L.jpg`}
                    alt="Cover Image"
                />
                <br />
                <br />
                </Col>
                <Col lg="8">
                    <h3>{book.title}</h3>
                    {book.description && (
                        <p>
                            {typeof book.description === "string" ? book.description : book.description.value}
                        </p>
                    )}

                    <br />

                    <h5>Characters</h5>
                    {(
                    <p>
                        {Array.isArray(book.subject_people) ? book.subject_people.join(", ") : "No characters listed"}
                    </p>)}
                    <br />
                    <br />

                    <h5>Settings</h5>
                    {(
                    <p>
                        {Array.isArray(book.subject_places) ? book.subject_places.join(", ") : "No places listed"}
                    </p>)}
                    <br />
                    <br />

                    <h5>More Information</h5>
                    {book.links && book.links.length > 0 && (
                        book.links.map((temp, index) => { //AI help for index span key to prevent warning
                            //console.log("test123");
                            return (<span key={index}><a href={temp.url} target="_blank">{temp.title}</a>
                            <br /></span>);
                        })
                    )}
                </Col>
            </Row>
        </Container>
        {showFavouriteBtn && (
            <Button 
              variant={showAdded ? "primary" : "outline-primary"} 
              onClick={favouritesClicked}
            >
              {showAdded ? "+ Favourite (added)" : "+ Favourite"}
            </Button>
        )}
    </>);
}