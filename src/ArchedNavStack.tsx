type NavItem = {
  imageUrl: string;
  label: string;
};

type ArchedNavStackProps = {
  items: NavItem[];
};

export default function ArchedNavStack({ items }: ArchedNavStackProps) {
  return (
    <div className="flex flex-col gap-6 items-center">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="relative w-40 h-64 overflow-hidden rounded-t-full shadow-lg"
        >
          <img
            src={item.imageUrl}
            alt={item.label}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
