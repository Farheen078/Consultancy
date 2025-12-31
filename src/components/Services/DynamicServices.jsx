import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collection, query, where, getDocs } from '@firebase/firestore';
import { db } from '../../firebase-config';
import CareerCounseling from './CareerCounseling/CareerCounseling';
import Documentation from './Documentation/Documentation';

export default function DynamicService() {
  const { slug } = useParams();
  const [loading, setLoading] = useState(false);

  // Just return your existing components based on URL
  if (slug === 'career-counseling' || slug === 'chart-your-career-path-with-expert-guidance') {
    return <CareerCounseling />;
  }
  
  if (slug === 'visa-documentation-services' || slug === 'documentation') {
    return <Documentation />;
  }

  return <div>Service not found</div>;
}