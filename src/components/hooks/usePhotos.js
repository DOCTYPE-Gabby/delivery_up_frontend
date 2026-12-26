import { useState } from "react";

export default function useGenericPhotos(initialState) {
  const [photos, setPhotos] = useState(initialState);
  const [previewUrls, setPreviewUrls] = useState(initialState);

  function handlePhotoChange(file, type) {
    if (!file) return;

    setPhotos((prev) => ({ ...prev, [type]: file }));

    setPreviewUrls((prev) => ({ ...prev, [type]: URL.createObjectURL(file) }));
  }

  return { photos, previewUrls, handlePhotoChange };
}
