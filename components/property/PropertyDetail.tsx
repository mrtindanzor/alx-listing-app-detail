import { PropertyProps } from "@/interfaces/index";
import Image from "next/image";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({
  property,
}) => {
  return (
    <div className="container mx-auto p-6 grid lg:grid-cols-2 gap-x-4 *:not-first:h-fit">
      {/* Image Grid */}
      <div className="relative h-100 lg:row-span-4 row-start-1 col-start-1 w-full grid mt-4">
        <Image
          src={property.image}
          alt={property.name}
          fill
          className="size-full object-cover rounded-lg"
        />
      </div>

      <h1 className="text-4xl font-bold mt-4">{property.name}</h1>

      <div className=" lg:row-start-2 lg:col-start-2 flex h-fit items-center space-x-2">
        <span className="text-yellow-500">{property.rating} stars</span>
        <span>
          {property.address.city}, {property.address.country}
        </span>
      </div>

      {/* Description */}

      {/* Amenities */}
      <div className="mt-4">
        <h2 className="text-2xl font-semibold">What this place offers</h2>
        <ul className="flex flex-wrap space-x-4">
          {property.category.map((amenity, index) => (
            <li key={index} className="bg-gray-200 p-2 rounded-md">
              {amenity}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PropertyDetail;
