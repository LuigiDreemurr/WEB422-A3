/*********************************************************************************
* WEB422 – Assignment 3
*
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
*
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
* Name: __MATT Swanson____ Student ID: ___146126248___ Date: ___Aug 09, 2026___
* Vercel App (Deployed) Link: ____https://web-422-a3-puce.vercel.app/__________
* 
********************************************************************************/


import PageHeader from "@/components/PageHeader";
import useSWR from 'swr';
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {Pagination, Table, Form, Button, Row, Col} from 'react-bootstrap'
import { useForm } from 'react-hook-form';

export default function Home() 
{
	const router = useRouter();

	const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      author: '',
      title: '',
      subject: '',
      language: '',
      first_publish_year: ''
    }
  });

	const submitForm = (data) => 
	{
    	router.push({
      	pathname: '/books',
      	query: Object.fromEntries(Object.entries(data).filter(([key, value]) => value !== ''))
    });
  };

  return (
	<>
		{/*<h3>Search</h3>*/}
		<br />
		<PageHeader text='Search' subtext='Find books from the Open Library API' />
		<br />
		<Form onSubmit={handleSubmit(submitForm)}>{/*Used AI for the form generation*/}
		  <Row>
		    <Col md={6}>
		      <Form.Group className="mb-3">
		        <Form.Label>Author (Required)</Form.Label>
		        <Form.Control 
		          type="text" 
		          placeholder="e.g. Terry Pratchett"
		          className={errors.author ? "is-invalid" : ""}
		          {...register('author', { required: true })} 
		        />
		        {errors.author && (
		          <Form.Control.Feedback type="invalid">
		            Author is required.
		          </Form.Control.Feedback>
		        )}
		      </Form.Group>
		    </Col>
		    <Col md={6}>
		      <Form.Group className="mb-3">
		        <Form.Label>Title</Form.Label>
		        <Form.Control 
		          type="text" 
		          placeholder="e.g. Mort"
		          {...register('title')} 
		        />
		      </Form.Group>
		    </Col>
		  </Row>
		
		  <Row>
		    <Col md={4}>
		      <Form.Group className="mb-3">
		        <Form.Label>Subject</Form.Label>
		        <Form.Control 
		          type="text" 
		          placeholder="e.g. Fiction"
		          {...register('subject')} 
		        />
		      </Form.Group>
		    </Col>
		    <Col md={4}>
		      <Form.Group className="mb-3">
		        <Form.Label>Language</Form.Label>
		        <Form.Control 
		          type="text" 
		          placeholder="e.g. eng"
		          {...register('language')} 
		        />
		      </Form.Group>
		    </Col>
		    <Col md={4}>
		      <Form.Group className="mb-3">
		        <Form.Label>First Publish Year</Form.Label>
		        <Form.Control 
		          type="number" 
		          placeholder="e.g. 1987"
		          {...register('first_publish_year')} 
		        />
		      </Form.Group>
		    </Col>
		  </Row>
		
		  <Row>
		    <Col>
		      <Button variant="primary" type="submit" className="mt-3">
		        Search
		      </Button>
		    </Col>
		  </Row>
		</Form>
	</>
  );
}
