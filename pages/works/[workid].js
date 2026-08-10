import { useRouter } from "next/router";
import useSWR from 'swr';
import BookDetails from '@/components/BookDetails';
import Error from 'next/error';
import PageHeader from '@/components/PageHeader';

const fetcher = (url) => fetch(url).then((res) => res.json()); 

export default function Home() 
{

  const router = useRouter();
  const {workid} = router.query;
  const { data, error, isLoading } = useSWR(`https://openlibrary.org/works/${workid}.json`, fetcher);

  if (error)
    return (<Error statusCode={404} />);
  if (isLoading || !data)
    return (null);


  return (
    <>
      <PageHeader text={data.title} />
      {/*<BookDetails book={data} />*/}
      <BookDetails book={data} workId={workid} />
    </>
  );
}
