import{forceSignout} from "./authToken"
export const graphQLClient = async (query: string, variables?: Record<string, any>,token?:string) => {
    const url  = import.meta.env.VITE_BACKEND_URL
    const response = await fetch(url+'/graphql', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization' : token?`Bearer ${token}`:""
        },
        body: JSON.stringify({
            query, 
            variables,
        }),
    });

    if(response.status === 401)
    {
        forceSignout();
    }

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const result = await response.json();

    if (result.errors) {
        throw new Error(`GraphQL error: ${result.errors.map((e: any) => e.message).join(', ')}`);
    }

    return result.data; // Return the data from the response
};

