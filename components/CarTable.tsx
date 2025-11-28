'use client';

interface Car {
  id: number;
  carname: string;
  carbrand: string;
  carmodel: string;
  carprice: string;
}

interface CarTableProps {
  cars: Car[];
  showActions?: boolean;
  onEdit?: (car: Car) => void;
  onDelete?: (id: number) => void;
}

export default function CarTable({ cars, showActions = false, onEdit, onDelete }: CarTableProps) {
  if (cars.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No cars found in the database.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              ID
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Brand
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Model
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Price (USD)
            </th>
            {showActions && (
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {cars.map((car) => (
            <tr key={car.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {car.id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {car.carname}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {car.carbrand}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {car.carmodel}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ${car.carprice}
              </td>
              {showActions && (
                <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(car)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(car.id)}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Delete
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}