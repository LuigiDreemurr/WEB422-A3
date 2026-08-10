import Card from 'react-bootstrap/Card';

export default function PageHeader({text, subtext})
{
    return (
    <>
        <Card>
          <Card.Body>
            <Card.Title>{text}</Card.Title>
            {subtext && (
              <Card.Text>
                {subtext}
              </Card.Text>
            )}
          </Card.Body>
        </Card>
        <br />
    </>);
}
