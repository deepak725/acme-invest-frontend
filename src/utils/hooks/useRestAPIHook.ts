import { useState } from 'react';
import axios, { AxiosError } from 'axios';
import { logSevereError } from '../logging';
import { useUser } from '../../context/useUser';

const useRestApi = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<null | any>(null);
  const [error, setError] = useState<boolean | null>(null);
  const user = useUser();
  const makeApiCall = async (endpoint: string, body?: any, headers?: Record<string, string>) => {
    try {
      setLoading(true);
      const config = headers ? { headers } : {};
      const response = body
        ? await axios.post(endpoint, { data: body }, config) // POST request with body and headers
        : await axios.get(endpoint, config);  

      if(response.data.res)
      {
        response.data = response.data.res;
      }
      setData(response.data);
      return response.data;
    } catch (error) {
      console.error('Error during API call:', error);
      setError(true);
      logSevereError(`Api call failed, endpoint: ${endpoint}`,'useRestApi','makeApiCall');
      if(error instanceof AxiosError)
      {
          if(error.status === 401)
          {
            user.logout();
          }
      }
      throw error;
    } finally {
      setLoading(false);
    }
  };
  return { loading, data, error, makeApiCall };
}  // Re-run the effect if endpoint or body changes


export default useRestApi;
