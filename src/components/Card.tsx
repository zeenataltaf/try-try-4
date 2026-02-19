import Image from "next/image";

type CardProps = {
  image: string;
  title: string;
  description: string;
};

export default function Card({ image, title, description }: CardProps) {
  return (
    <div className="group rounded-2xl overflow-hidden shadow-lg bg-white transition transform hover:scale-105 hover:shadow-2xl">
      <Image
        src={image}
        alt={title}
        width={600}
        height={400}
        className="w-full h-60 object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>

        <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
          View Details
        </button>
      </div>
    </div>
  );
}
