import { getStore } from "../services/storeServices";
import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { updateMyStore } from "../services/storeServices";
import useGenericPhotos from "./hooks/usePhotos";
import handleChange from "./hooks/useHandleInputs";
import handleSubmit from "./hooks/handleForms";
import "../styles/global.css";
import styles from "../styles/myStore.module.css";
import { checkAuthToken } from "../services/token";
import Unauthorized from "./unauthorized";

export function MyStore() {
  const [unauthorized, setUnauthorized] = useState(false);
  const [token, setToken] = useState(null);
  const [myStore, setMyStore] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const { photos, previewUrls, handlePhotoChange } = useGenericPhotos({
    profile_picture: null,
    banner: null,
  });
  const navigate = useNavigate();
  const bannerInputRef = useRef(null);
  const profileInputRef = useRef(null);
  useEffect(() => {
    async function loadPage() {
      const auth = checkAuthToken();
      if (!auth.isAuthenticated) {
        setUnauthorized(true);
        return;
      }
      const store = await getStore();
      if (store.data !== null) {
        setToken(auth.token);
        setMyStore(store.data);
      }
    }
    loadPage();
  }, []);
  const handleFileChange = (field, value) => {
    handleChange(field, value, setMyStore);
  };

  async function handleFormSubmit(e) {
    const form = new FormData();
    form.append("store_name", myStore.store_name);
    if (photos.profile_picture)
      form.append("profile_picture", photos.profile_picture);
    if (photos.banner) form.append("banner", photos.banner);
    
    await handleSubmit(e, form, updateMyStore, (result) => {
      
      setIsEditing(false);
    });
  }

  if (unauthorized) {
    return <Unauthorized />;
  }

  if (!myStore && !token) {
    return (
      <div className="noStore">
        Oops! No Store Found 😭
        <Link to={"/create-store"}>Register New Store</Link>
      </div>
    );
  }

  return (
    <>
      <ul className={styles.storeMenu}>
        <li>
          <Link to={"/my-store/menu"}>Menu</Link>
        </li>
        <li>
          <Link to={"/orders"}>Orders</Link>
        </li>
        <li>
          <Link to={"/reviews"}>Reviews</Link>
        </li>
      </ul>

      <form onSubmit={handleFormSubmit} className={styles.test}>
        <div className={styles.storePhotos}>
          <div
            className={`${styles.storeBannerPicture} ${isEditing ? styles.editing : ""}`}
            style={{
              backgroundImage: `url(${previewUrls.banner || myStore.banner})`,
            }}
            onClick={() => {
              if (isEditing) bannerInputRef.current.click();
            }}
          >
            <div className={styles.editIconBanner}></div>
          </div>

          <input
            type="file"
            className={styles.banInp}
            ref={bannerInputRef}
            onChange={(e) => {
              setIsEditing(true);
              handlePhotoChange(e.target.files[0], "banner");
            }}
          />

          <div
            className={`${styles.storeProfilePicture} ${isEditing ? styles.editing : ""}`}
            style={{
              backgroundImage: `url(${previewUrls.profile_picture || myStore.profile_picture})`,
            }}
            onClick={() => {
              if (isEditing) profileInputRef.current.click();
            }}
          >
            <div className={styles.editIcon}></div>
          </div>
          <input
            className={styles.pfpInp}
            type="file"
            accept="image/*"
            ref={profileInputRef}
            onChange={(e) => {
              setIsEditing(true);
              handlePhotoChange(e.target.files[0], "profile_picture");
            }}
          />
        </div>

        <div className={styles.storeNameInpBtn}>
          <input
            className={styles.storeName}
            type="text"
            readOnly={!isEditing}
            value={myStore.store_name}
            onChange={(e) => handleFileChange("store_name", e.target.value)}
          />

          <button
            type={isEditing ? "submit" : "button"}
            onClick={(e) => {
              if (!isEditing) {
                e.preventDefault();
                setIsEditing(true);
              }
            }}
          >
            {isEditing ? "Save" : "Edit"}
          </button>
        </div>
      </form>
    </>
  );
}
