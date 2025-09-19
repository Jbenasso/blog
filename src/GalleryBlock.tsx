type GalleryProps = {
  items: { img: string; label: string }[];
};

export default function GalleryBlock({ items }: GalleryProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 my-6">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="bg-lightgray rounded-xl shadow overflow-hidden"
        >
          <img
            src={item.img}
            alt={item.label}
            className="w-full h-32 object-cover"
          />
          <p className="p-2 text-center text-sm text-taupe">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
