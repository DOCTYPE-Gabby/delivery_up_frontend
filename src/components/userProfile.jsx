import { useEffect, useState, useRef } from "react";
import { loadUser, patchUser } from "../services/userServices";
import handleChange from "./hooks/useHandleInputs";
import handleSubmit from "./hooks/handleForms";
import useGenericPhotos from "./hooks/usePhotos";
import { checkAuthToken } from "../services/token";
import { useNavigate } from "react-router-dom";
import styles from "../styles/profiles.module.css";
import Unauthorized from "./unauthorized";

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const { photos, previewUrls, handlePhotoChange } = useGenericPhotos({
    profile_picture: null,
  });
  const [unauthorized, setUnauthorized] = useState(false);
  const profileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUserData() {
      const auth = checkAuthToken();
      if (!auth.isAuthenticated) {
        setUnauthorized(true);
        return;
      }

      try {
        const userData = await loadUser();
        setUser(userData);
      } catch (error) {
        console.log("Error, could not load user ", error);
      }
    }

    fetchUserData();
  }, []);

  async function handleFormSubmit(e) {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("user_name", user.username);
      formData.append("email", user.email);

      if (photos.profile_picture) {
        formData.append("profile_picture", photos.profile_picture);
      }

      const result = await patchUser(formData);
      
      setUser(result.data || result);
      setIsEditing(false);
    } catch (error) {
      console.log(error);
    }
  }

  if (unauthorized) {
    return <Unauthorized />;
  }

  return (
    <div className={styles.profilePage}>
      <form className={styles.profileForm} onSubmit={handleFormSubmit}>
        <div
          className={`${styles.profilePicture} ${isEditing ? styles.editing : ""}`}
          style={{
            backgroundImage: `url(${previewUrls.profile_picture || user?.url || "/imgs/nopfp.svg"})`,
          }}
          onClick={() => {
            if (isEditing) profileInputRef.current.click();
          }}
        >
          <div className={styles.editIcon}></div>
        </div>
        <input
          type="file"
          className="uploadPhoto"
          accept="image/*"
          ref={profileInputRef}
          onChange={(e) => {
            handlePhotoChange(e.target.files[0], "profile_picture");
            setIsEditing(true);
          }}
        />

        <div className={styles.profileInfo}>
          <input
            type="text"
            readOnly={!isEditing}
            value={user?.user_name || ""}
            onChange={(e) => {
              handleChange("user_name", e.target.value, setUser);
            
            }}
          />
          <input
            type="text"
            readOnly={!isEditing}
            value={user?.email || ""}
            onChange={(e) => {
              handleChange("email", e.target.value, setUser);
            }}
          />
        </div>

        <button
          type={!isEditing ? "button" : "submit"}
          onClick={(e) => {
            if (!isEditing) {
              e.preventDefault();
              setIsEditing(true);
            }
          }}
        >
          {!isEditing ? "Edit" : "Save"}
        </button>
      </form>
    </div>
  );
}
