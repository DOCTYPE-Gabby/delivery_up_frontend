import { GenericForm } from "./genericForm";
import handleGenericSubmit from "../services/genericService";
import { newItemInputs } from "../config/formConfigStore";
import { store_URLS } from "../services/urls";
import useGenericPhotos from "./hooks/usePhotos";
import { checkAuthToken } from "../services/token";
import Unauthorized from "./unauthorized";
import { useEffect, useState } from "react";

export default function AddNewItem() {
  const [unauthorized, setUnauthorized] = useState(false);
  const { photos, previewUrls, handlePhotoChange } = useGenericPhotos({
    item_photo: null,
  });
  const [errorMsg, setErrorMsg] = useState("");
  useEffect(() => {
    async function loadPage() {
      const auth = checkAuthToken();
      if (!auth.isAuthenticated) {
        setUnauthorized(true);
        return;
      }
    }
    loadPage();
  }, []);
  if (unauthorized) {
    return <Unauthorized />;
  }

  return (
    <div className="item-form-container">
      <img className="ft" src={previewUrls.item_photo} alt="" />
      <input
        type="file"
        onChange={(e) =>
          handlePhotoChange(e.target.files[0], "item_photo", (result) => {
           
            navigate("/my-store");
          })
        }
      />
      <GenericForm
        inputs={newItemInputs}
        onSubmit={(event) => {
          const res = handleGenericSubmit(event, photos, store_URLS.new_item, "POST");
          setErrorMsg(res);
        }}
        btnText={"Add New Item"}
        cssClass={"itemForm"}
        errorMsg={errorMsg}
      />
    </div>
  );
}
