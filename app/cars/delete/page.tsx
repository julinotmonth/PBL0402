'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import CarTable from '@/components/CarTable';

interface Car {
  id: number;
  carname: string;
  carbrand: string;
  carmodel: string;
  carprice: string;
}

export default function DeleteCar() {
  const router = useRouter();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await fetch('/api/cars');
      const data = await response.json();
      setCars(data);
    } catch (err) {
      console.error('Failed to fetch cars:', err);
      setError('Failed to load cars');
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm('Are you sure you want to delete this car?');
    if (!confirmed) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`/api/cars?id=${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete car');
      }

      alert('Car deleted successfully!');
      fetchCars(); // Refresh the list
      router.refresh();
    } catch (err) {
      setError('Failed to delete car. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Delete Car</h1>
        <p className="text-gray-600 mb-6">
          Click the delete button to remove a car from the database
        </p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {loading && (
          <div className="text-center py-4 text-blue-600">
            Deleting car...
          </div>
        )}

        <CarTable cars={cars} showActions={true} onDelete={handleDelete} />
      </div>
    </div>
  );
}