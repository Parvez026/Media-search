import { useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";

const CollectionPages = () => {

  const collection = useSelector((state) => state.collection.items);
  return <div className="flex flex-wrap gap-6 p-5 overflow-auto">
    {collection.map(function(item,idx){
        return <div key={idx}>
            <CollectionCard item={item}/>
        </div>
    })}
  </div>;
};

export default CollectionPages;
