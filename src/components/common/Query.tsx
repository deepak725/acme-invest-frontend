import React from 'react';
import { useQuery } from '@apollo/client';

interface QueryProps {
  children: (args: { data: any; refetch: (variables?: any) => void }) => React.ReactNode;
  query: any;
  variables?: any;
  loadingComponent?: React.ReactNode;
  onError?: (error: any) => void;
}

const Query: React.FC<QueryProps> = ({ children, query, variables, loadingComponent, onError }) => {
  const { data, loading, error,refetch } = useQuery(query, {
    variables: variables,
  });

  if (loading || error) {
    if (error) {
      onError && onError(error);
      console.error("API Error:", error); // Log the error for debugging
    }
    return loadingComponent || <p>Loading...</p>;
  }

  return <>{children({data,refetch})}</>;
};

export default Query;
