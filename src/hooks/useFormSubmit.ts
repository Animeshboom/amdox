import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { toast } from "sonner";

interface UseFormSubmitOptions<TData, TVariables> extends UseMutationOptions<TData, Error, TVariables> {
  successMessage?: string | ((data: TData) => string);
  errorMessage?: string | ((error: Error) => string);
}

export function useFormSubmit<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: UseFormSubmitOptions<TData, TVariables>
) {
  return useMutation({
    mutationFn,
    ...options,
    onSuccess: (data, variables, context) => {
      if (options?.successMessage) {
        const message =
          typeof options.successMessage === "function"
            ? options.successMessage(data)
            : options.successMessage;
        toast.success(message);
      }
      options?.onSuccess?.(data, variables, context);
    },
    onError: (error, variables, context) => {
      if (options?.errorMessage) {
        const message =
          typeof options.errorMessage === "function"
            ? options.errorMessage(error)
            : options.errorMessage;
        toast.error(message);
      } else {
        toast.error(error.message || "An unexpected error occurred.");
      }
      options?.onError?.(error, variables, context);
    },
  });
}
