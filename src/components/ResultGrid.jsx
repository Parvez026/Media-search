import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideo } from "../api/MediaApi";
import { setError, setResults, setLoading } from "../features/SearchSlice";
import { useEffect } from "react";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const { query, activeTab, loading, error, results } = useSelector(
    (store) => store.search,
  );
  const dispatch = useDispatch();
  useEffect(() => {
    if (!query.trim()) return;

    const getData = async () => {
      try {
        dispatch(setLoading());
        let data = [];
        if (activeTab === "photos") {
          let response = await fetchPhotos(query);
          data = response.results.map((item) => ({
            id: item.id,
            title: item.alt_description,
            type: "photos",
            thumbnail: item.urls.small,
            src: item.urls.full,
            url:item.links.html
          }));
        }
        if (activeTab === "videos") {
          let response = await fetchVideo(query);
          data =response.videos.map((item) => ({
            id:item.id,
            title:item.user.name || "video",
            type:"videos",
            thumbnail:item.image,
            src:item.video_files[0].link,
            url:item.url
          }));
        }
        dispatch(setResults(data));
      } catch (err) {
        dispatch(setError(err));
      }
    };

    getData();
  }, [query, activeTab,dispatch]);
  if (error) return <h1>error</h1>;
  if (loading) return <h1>Loading...</h1>;
  return (
    <div className="flex flex-wrap gap-6 p-5 overflow-auto">
      {results.map((item, idx) => {
        return <div key={idx}>
            <ResultCard item={item}/>
        </div>;
      })}
    </div>
  );
};

export default ResultGrid;
