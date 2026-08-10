import useSWR from 'swr';
import Link from 'next/link';
import { Card, Button, Spinner } from 'react-bootstrap';

export default function BookCard({ workId }) 
{
  const { data, error } = useSWR(`https://openlibrary.org/works/${workId}.json`);

  if (error || !data) 
  {
    return null; // Or return a simple loading placeholder/spinner
  }

  // Cover image URL using -M.jpg per assignment spec
  let imgUrl;
  if (data.covers && data.covers.length > 0)
  {
    imgUrl = `https://covers.openlibrary.org/b/id/${data.covers[0]}-M.jpg`;
  }
  else
  {
    imgUrl = 'https://via.placeholder.com/180x275?text=No+Cover';
  }

  return (
    <Card>
      <Card.Img 
        variant="top" 
        src={imgUrl} 
        alt={data.title || "Book Cover"} 
        onError={(e) => 
        {
          e.target.onerror = null; 
          e.target.src = 'https://via.placeholder.com/180x275?text=No+Cover';
        }}
      />
      <Card.Body>
        <Card.Title>{data.title || "Untitled"}</Card.Title>
        <Card.Text>
          <strong>Published: </strong>{data.first_publish_date || "N/A"}
        </Card.Text>
        <Link href={`/works/${workId}`} passHref legacyBehavior>
          <Button variant="primary">View Details</Button>
        </Link>
      </Card.Body>
    </Card>
  );
}
