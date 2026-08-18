import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=10`
      );

      setUserData((oldData) => {
        return [...oldData, ...response.data];
      });
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Get data whenever index changes
  useEffect(() => {
    getData();
  }, [index]);

  // Infinite scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100
      ) {
        if (!loading) {
          setIndex((prevIndex) => prevIndex + 1);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loading]);

  let printUserData = (
    <h3 className="text-gray-400 text-xs absolute font-semibold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return <Card key={elem.id || idx} elem={elem} idx={idx} />;
    });
  }

  return (
    <div className="bg-black min-h-screen p-4 text-white">
      <div className="flex flex-wrap gap-4">
        {printUserData}
      </div>

      {loading && (
        <div className="flex justify-center items-center p-6">
          <h3 className="text-gray-400 font-semibold">
            Loading more...
          </h3>
        </div>
      )}
    </div>
  );
};

export default App;