import { useDispatch } from "react-redux"
import { removeCollection, removeTost } from "../features/CollectionSlice"


const CollectionCard = ({item}) => {
  const dispatch= useDispatch()
  const removeFromCollection=(item)=>{
    dispatch(removeCollection(item.id))
    dispatch(removeTost())
  }
  return (
      <div className="relative w-[18vw] h-70 bg-white rounded-xl overflow-hidden">
      <a target="-blank" href={item.url}>
        <div className="h-full">
          {item.type == "photos" ? (
            <img
              className="h-full w-full object-cover object-center"
              src={item.src}
              alt=""
            />
          ) : (
            ""
          )}
          {item.type == "videos" ? (
            <video
              className="h-full w-full object-cover object-center"
              autoPlay
              loop
              muted
              src={item.src}
            ></video>
          ) : (
            ""
          )}
        </div>
      </a>
      <div className="absolute gap-2 bottom-0 px-5 py-2 w-full flex items-center justify-between">
        <h1 id="bottom" className="font-semibold h-11">
          {item.title}
        </h1>
        <button
          onClick={() => {
          removeFromCollection(item)
          
          }}
          className="px-3 py-1 bg-(--c2) rounded text-black cursor-pointer"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default CollectionCard