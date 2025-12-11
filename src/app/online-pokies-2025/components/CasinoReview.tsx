interface Feature {
  name: string;
  available: boolean;
  details: string;
}

interface CasinoReviewProps {
  id: string;
  rank: number;
  title: string;
  rating: string;
  features: Feature[];
  description: string[];
}

export default function CasinoReview({
  id,
  rank,
  title,
  rating,
  features,
  description,
}: CasinoReviewProps) {
  return (
    <article
      id={id}
      className="bg-white rounded-lg shadow-md p-6 md:p-8 mb-8 scroll-mt-20"
    >
      <div className="flex items-start justify-between mb-4 gap-4">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 flex-1">
          {rank}. {title}
        </h3>
        <div className="flex items-center flex-shrink-0">
          <span className="text-sm md:text-lg font-bold text-yellow-500">
            {rating}
          </span>
          <span className="text-xs md:text-sm text-gray-600 ml-1">/ 10</span>
        </div>
      </div>

      <div className="overflow-x-auto mb-6">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th
                scope="col"
                className="px-4 py-3 text-left font-semibold text-gray-900 border-b-2 border-gray-300"
              >
                Feature
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-center font-semibold text-gray-900 border-b-2 border-gray-300"
              >
                Available?
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left font-semibold text-gray-900 border-b-2 border-gray-300"
              >
                Details
              </th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="px-4 py-3 border-b border-gray-200 font-medium text-gray-900">
                  {feature.name}
                </td>
                <td className="px-4 py-3 border-b border-gray-200 text-center">
                  {feature.available ? (
                    <span className="text-green-600 text-xl">✅</span>
                  ) : (
                    <span className="text-red-600 text-xl">❌</span>
                  )}
                </td>
                <td className="px-4 py-3 border-b border-gray-200 text-gray-700">
                  {feature.details}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-4">
        {description.map((paragraph, index) => (
          <p key={index} className="text-gray-700 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
