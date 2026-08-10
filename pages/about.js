import Card from 'react-bootstrap/Card';
import Link from "next/link";
import BookDetails from "@/components/BookDetails";
import PageHeader from "@/components/PageHeader";
import useSWR from 'swr';
import { useRouter } from "next/router";

//const fetcher = (url) => fetch(url).then((res) => res.json()).then((data) => ({ props: { book: data } })); //AI Help

export function getStaticProps() 
{
  // Call an external API endpoint to get posts
  return new Promise((resolve,reject)=>{
    fetch('https://openlibrary.org/works/OL8136329M.json').then(res=>res.json()).then(data=>
    {
      resolve({ props: { book: data } })
    })
  })
}

export default function Home(props) 
{
  //const router = useRouter();
  //const { data, error, isLoading } = useSWR(`https://openlibrary.org/works/OL8136329M.json`, fetcher);

  //console.log(props);

  //if (error)
  //    return (<div>{placeholder()}Failed to load product. 🙁</div>);
  if (!props.book) //isLoading || 
    return (<div>{placeholder()}Loading product details... ⏳</div>);

  return (
    <>
      {placeholder()}

      {/*<BookDetails book={props.book} />*/}
      <BookDetails book={props.book} workId="OL8136329M" showFavouriteBtn={false} />
    </>
  );
}

function placeholder()
{
  return (
  <>
    <title>About</title>
    <PageHeader text="About the developer: MATT Swanson" />
    <p>I am a student at Seneca polytechnic</p>
    <p>I have procrastination problems among others (sorry!)</p>
    <p>I Love games and fantasy. A stronger note for magic related items!</p>
    <p>This book that I chose is a wild ride for an absolutly legendary adventure into one of the most fleshed out fantasy worlds ever made. Go through Xanth with one of the more noteworthy characters in their first step into the rich history of the world, and outside of it!</p>
    <p>There are lots of puns!</p>
    <br />
  </>
  );
}
