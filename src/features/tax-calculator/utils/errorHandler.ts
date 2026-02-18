import { notifyError } from "./notifications";



// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const handleApiError = (errorResponse: any): string => {
  // 1. Acceder al array de errores según tu formato backend
  const errors = errorResponse?.response?.data?.errors;
  
  if (Array.isArray(errors) && errors.length > 0) {
    const firstError = errors[0];
    const message = firstError.message || "An unexpected error occurred";
    
    // Aquí podrías lógica extra según el 'code' si fuera necesario
    notifyError(message);
    return message;
  }

  const genericMessage = "Network error. Please check your connection.";
  notifyError(genericMessage);
  return genericMessage;
};