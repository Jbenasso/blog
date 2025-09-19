type BannerProps = {
  imageUrl: string;
};

export default function Banner({ imageUrl }: BannerProps) {
  return (
    <div className="w-full h-48 md:h-64 overflow-hidden relative shadow">
      <img
        src={imageUrl}
        alt="Banner"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
