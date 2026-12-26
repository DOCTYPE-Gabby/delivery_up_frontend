export default async function handleSubmit(
  e,
  data,
  serviceFunction,
  onSuccess,
) {
  e.preventDefault();
  try {
    const result = await serviceFunction(data);
    
    if (onSuccess) onSuccess(result);
  } catch (error) {
    console.error("error", error);
  }
}
