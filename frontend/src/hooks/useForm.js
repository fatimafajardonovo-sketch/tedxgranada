import { useState } from "react";

function useForm(initialValues) {
  // Todos los campos y mensajes del formulario se guardan juntos.
  const [state, setState] = useState({
    values: initialValues,
    submitting: false,
    error: null,
  });
  const { values, submitting, error } = state;

  // Actualiza el campo que se acaba de cambiar y conserva los demás.
  function handleChange(event) {
    const { name, value } = event.target;
    setState((currentState) => ({
      ...currentState,
      values: { ...currentState.values, [name]: value },
      error: null,
    }));
  }

  // Deja que el componente decida qué hacer con los datos del formulario.
  async function handleSubmit(event, onSubmit) {
    event.preventDefault();
    setState((currentState) => ({
      ...currentState,
      submitting: true,
      error: null,
    }));

    try {
      await onSubmit(values);
    } catch (requestError) {
      setState((currentState) => ({
        ...currentState,
        error: requestError.message,
      }));
    } finally {
      setState((currentState) => ({ ...currentState, submitting: false }));
    }
  }

  return { values, submitting, error, handleChange, handleSubmit };
}

export default useForm;
