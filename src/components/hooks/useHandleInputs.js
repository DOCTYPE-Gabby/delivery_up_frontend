export default function handleChange(field, value, setStateFunction) {
  setStateFunction((prev) => ({
    ...prev,
    [field]: value,
  }));
}
