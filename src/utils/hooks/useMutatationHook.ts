import { useMutation } from '@apollo/client';
import { toast } from 'react-hot-toast';
import { DocumentNode } from '@apollo/client';
import { ApolloError } from '@apollo/client/errors';

// Define the custom hook
const useMutateWithToast = (mutation: DocumentNode, successMessage: string, errorMessages: Record<string, string>) => {
  const [mutate,{ loading, error,data }] = useMutation(mutation);

  const executeMutation = async (variables: any) => {
    // Use toast.promise to handle the mutation with different states
    toast.promise(
      mutate({ variables }),
      {
        loading: 'Saving...',
        success: successMessage,
        error: (error: ApolloError) => {
          console.error("Mutation error:", error.message);
          if (error.message in errorMessages) {
            return errorMessages[error.message];
          } else {
            return "Something went wrong!";
          }
        },
      }
    );
  };

  return {executeMutation,loading,error,data};
};

export default useMutateWithToast;
