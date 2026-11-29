import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

const cache = new InMemoryCache();

const link = new HttpLink({
  uri: `${import.meta.env.VITE_BACKEND_URL}/graphql`,
});

const client = new ApolloClient({
  cache,
  link,
});

export default client;
