import { useParams } from "react-router-dom";
import { getMenuStore } from "../services/storeServices";
import { useEffect, useState } from "react";
import StoreMenu from "./storeMenu";

export default function StorePage() {
  const { store_id, view } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await getMenuStore(store_id);
        

        setData(result);
      } catch (error) {
        console.log(error);
      }

      if (!data) {
        console.log("error fetch");
      }
    }
    fetchData();
  }, [store_id, view]);

  return (
    <div className="store-page-container">
      {view === "menu" && data && <StoreMenu menuItems={data} />}
    </div>
  );
}
