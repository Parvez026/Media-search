import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../features/SearchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  
  const submitHandeler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));

    setText("");
  };
  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandeler(e);
        }}
        className=" bg-(--c4) flex justify-between gap-8 p-10"
      >
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            
          }}
          required
          className="px-4 py-2 border-2 w-full text-2xl rounded outline-none"
          type="text"
          placeholder="Search anything..."
        />
        <button className="active:scale-95 cursor-pointer px-4 py-2 border-2 text-2xl rounded">
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
