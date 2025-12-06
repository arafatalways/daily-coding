import { Star } from "lucide-react";

const StarGroup = ({ count }: { count: number }) => {
  return (
    <div>
      <div className="flex gap-x-2 py-1">
        {[1, 2, 3, 4, 5].map((data) => (
          <div key={data}>
            {data > Math.floor(count) ? (
              <Star size={16} />
            ) : (
              <Star size={16} className="text-yellow-400" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StarGroup;
