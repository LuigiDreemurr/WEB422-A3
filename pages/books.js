/*********************************************************************************
* WEB422 – Assignment 1
*
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
*
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
* Name: __MATT Swanson____ Student ID: ___146126248___ Date: ___June 15, 2026___
*
********************************************************************************/


import PageHeader from "@/components/PageHeader";
import useSWR from 'swr';
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {Pagination, Table} from 'react-bootstrap'

export default function Books() 
{
  const [page, setPage] = useState(1);
  const router = useRouter();
  //const author = 'Dan Brown'; //'Piers Anthony'; I'd do this one but theres almost no metadata for them! Doesn't show well with the site...

  let queryString = { ...router.query };
  let qParts = [];
  Object.entries(queryString).forEach(([key, value]) => {
    qParts.push(`${key}:${value}`);
  });
  if (qParts.length > 0) {
    queryString = qParts.join(' AND ');
  }

  const previous = function()  //might change to arror function
  {
    if (page > 1)
    {
      setPage(page - 1);
    }
  };

  const next = function()
  {
    setPage(page + 1);
  };

  const { data, error, isLoading } = useSWR(
    `https://openlibrary.org/search.json?q=${queryString}&page=${page}&limit=10&fields=key,title,first_publish_year`, 
    { keepPreviousData: true }
  );

  //const { data, error, isLoading } =
  //  useSWR(`https://openlibrary.org/search.json?q=author:${encodeURIComponent(author)}&page=${page}&limit=10&fields=key,title,first_publish_year`, {keepPreviousData: true});

  if (error)
    return (<div>Failed to load product. 🙁</div>);
  if (isLoading || !data)
    return (<div>Loading product details... ⏳</div>);

    console.log(data);

  return (
    <>
      <PageHeader text={"Search results"} subtext={queryString}/>
      <Table striped hover>
        <thead>
          <tr>
            <th>Title</th>
            <th>First Published</th>
          </tr>
        </thead>
        <tbody>
        {
          data.docs.map(book => 
          {
            return (
            <tr key={book.key} onClick={() => router.push("/" + book.key)}>
              <td>{book.title}</td>
              <td>{book.first_publish_year ? book.first_publish_year : "N/A"}</td>
            </tr>
            );
          })
        }
          
        </tbody>
      </Table>
      <Pagination>
        <Pagination.Prev disabled={page <= 1} onClick={previous} />
        <Pagination.Next disabled={10 > data.docs.length} onClick={next} />
      </Pagination>
    </>
  );
}
