import { getToken } from './authenticate';

async function makeRequest(url, method = 'GET') 
{
  const token = getToken();

  const res = await fetch(url, 
  {
    method: method,
    headers: 
    {
      'Authorization': `JWT ${token}`, // Header format standard
      'content-type': 'application/json',
    },
  });

  if (res.status === 200) 
  {
    return await res.json();
  } 
  else 
  {
    return []; // Return empty array on error
  }
}

export async function addToFavourites(id) 
{
  return await makeRequest(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, 'PUT');
}

export async function removeFromFavourites(id) 
{
  return await makeRequest(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, 'DELETE');
}

export async function getFavourites() 
{
  return await makeRequest(`${process.env.NEXT_PUBLIC_API_URL}/favourites`, 'GET');
}