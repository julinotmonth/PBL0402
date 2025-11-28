import CarTable from '@/components/CarTable';
import carDB from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const cars = carDB.getAll();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Car Management System
        </h1>
        <p className="text-gray-600 mb-6">
          Next.js Web Service with SQLite Database
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-100 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800">Total Cars</h3>
            <p className="text-3xl font-bold text-blue-600">{cars.length}</p>
          </div>
          <div className="bg-green-100 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800">Database</h3>
            <p className="text-sm font-medium text-green-600">SQLite (carsweb.db)</p>
          </div>
          <div className="bg-purple-100 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-800">Framework</h3>
            <p className="text-sm font-medium text-purple-600">Next.js 14</p>
          </div>
          <div className="bg-orange-100 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-orange-800">Features</h3>
            <p className="text-sm font-medium text-orange-600">CRUDS Operations</p>
          </div>
        </div>

        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">All Cars</h2>
        </div>

        <CarTable cars={cars} />
      </div>
    </div>
  );
}