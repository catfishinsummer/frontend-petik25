// import { useState } from "react";

// const Search = ({ totalPost, onSearchChange }) => {
//     const [search, setSearch] = useState("keyword");
    
//     const handleChangeSearch = (e) => {
//         const keyword = e.target.value.toLowerCase();
//     setSearch(keyword);
//     onSearchChange(keyword);
//   }
  

//         // Kirim nilai input ke parent (Article)

//   return (
//     <div>
//       Cari artikel : <input type="text" onChange={handleChangeSearch}/>
//       <br />
//       <small>Ditemukan {totalPost} data dengan pencarian kata {search}</small>
//     </div>
//   )
// };

// export default Search;

import { useState } from "react";

const Search = ({ totalPost, onSearchChange }) => {
  const [search, setSearch] = useState("keyword");

  const handleChangeSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setSearch(keyword);
    // const Cari = posts.filter((post) => {
    //   return post.title.toLowerCase().includes(search.toLowerCase());
    
    // mengirim hasil dari setSearch diatas  ke artikel 
    onSearchChange(keyword);
  };
  return (
    <div>
      Cari data: <input type="text" onChange={handleChangeSearch} />
      <br />
      <small>
        Ditemukan <b>{totalPost}</b> data dengan pencarian kata <b>{search}</b>
      </small>
    </div>
  );
};

export default Search;
