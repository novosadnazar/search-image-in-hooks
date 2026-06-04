import { useState, useEffect, useRef } from "react";
import searchImage from "./searchImages";
import { ImageGallery } from "./components/ImageGallery/ImageGallery";
import { Loader } from "./components/Loader/Loader";
import { Modal } from "./components/Modal/Modal";
import { Button } from "./components/Button/Button";
import { Searchbar } from "./components/Searchbar/Searchbar";
import "./App.css";

function App() {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false); 
  const [showModal, setShowModal] = useState(false);
  const [largeImageURL, setLargeImageURL] = useState("");
  const [tags, setTags] = useState("");

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }


    if (!query) return;

    fetchImages();
  }, [query, page]);

  const fetchImages = () => {
    setIsLoading(true);

    searchImage(query, page)
      .then((data) => {
        setImages((prevImages) => [...prevImages, ...data.hits]);
      })
      .catch((error) => console.log("Помилка при завантаженні:", error))
      .finally(() => setIsLoading(false));
  };

  const handleFormSubmit = (newQuery) => {
    if (newQuery === query) {
      return;
    }

    setQuery(newQuery);
    setImages([]);
    setPage(1);
  };

  const toggleModal = (url = "", imageTags = "") => {
    setShowModal((prevShowModal) => !prevShowModal);
    setLargeImageURL(url);
    setTags(imageTags);
  };

  return (
    <div className="container">
      <div className="App">
        <Searchbar onSubmit={handleFormSubmit} />

        {images.length > 0 && (
          <ImageGallery images={images} onItemClick={toggleModal} />
        )}

        {isLoading && <Loader />}

        {images.length > 0 && !isLoading && (
          <Button onClick={() => setPage((prevPage) => prevPage + 1)} />
        )}

        {showModal && (
          <Modal
            largeImageURL={largeImageURL}
            tags={tags}
            onClose={toggleModal}
          />
        )}
      </div>
    </div>
  );
}
////////////////////////
export default App;
