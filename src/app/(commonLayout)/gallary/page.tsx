import Image from "next/image";

const GallaryPage = () => {
  return (
    <div className="my-4">
      <h1 className="text-3xl font-semibold text-center ">Image Gallery</h1>
      <div className="flex justify-center items-center gap-3 mt-4">
        <img
          src="https://images.pexels.com/photos/36717/amazing-animal-beautiful-beautifull.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          alt="alt text"
        />

        <Image
          src="https://images.pexels.com/photos/36717/amazing-animal-beautiful-beautifull.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          alt="alt text"
          width={500}
          height={300}
        />
      </div>
    </div>
  );
};

export default GallaryPage;
