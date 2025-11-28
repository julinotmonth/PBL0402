'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Car {
  id: number;
  carname: string;
  carbrand: string;
  carmodel: string;
  carprice: string;
}

export default function UpdateCar() {
  const router = useRouter();
  const [cars, setCars] = useState<Car[]>([]);
  const [selectedCarId, setSelectedCarId] = useState('');
  const [formData, setFormData] = useState({
    carname: '',
    carbrand: '',
    carmodel: '',
    carprice: ''
  });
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
    }
  };

  const handleCarSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const carId = e.target.value;
    setSelectedCarId(carId);

    if (carId) {
      const selectedCar = cars.find(car => car.id === parseInt(carId));
      if (selectedCar) {
        setFormData({
          carname: selectedCar.carname,
          carbrand: selectedCar.carbrand,
          carmodel: selectedCar.carmodel,
          carprice: selectedCar.carprice
        });
      }
    } else {
      setFormData({
        carname: '',
        carbrand: '',
        carmodel: '',
        carprice: ''
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCarId) {
      setError('Please select a car to update');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/cars', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: parseInt(selectedCarId),
          ...formData
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update car');
      }

      alert('Car updated successfully!');
      router.push('/');
      router.refresh();
    } catch (err) {
      setError('Failed to update car. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Update Car</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="carSelect" className="block text-sm font-medium text-gray-700 mb-2">
              Select Car to Update *
            </label>
            <select
              id="carSelect"
              value={selectedCarId}
              onChange={handleCarSelect}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">-- Select Car --</option>
              {cars.map((car) => (
                <option key={car.id} value={car.id}>
                  {car.carname} (ID: {car.id})
                </option>
              ))}
            </select>
          </div>

          {selectedCarId && (
            <>
              <div>
                <label htmlFor="carname" className="block text-sm font-medium text-gray-700 mb-2">
                  Car Name *
                </label>
                <input
                  type="text"
                  id="carname"
                  name="carname"
                  value={formData.carname}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="carbrand" className="block text-sm font-medium text-gray-700 mb-2">
                  Brand *
                </label>
                <input
                  type="text"
                  id="carbrand"
                  name="carbrand"
                  value={formData.carbrand}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="carmodel" className="block text-sm font-medium text-gray-700 mb-2">
                  Model *
                </label>
                <input
                  type="text"
                  id="carmodel"
                  name="carmodel"
                  value={formData.carmodel}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="carprice" className="block text-sm font-medium text-gray-700 mb-2">
                  Price (USD) *
                </label>
                <input
                  type="text"
                  id="carprice"
                  name="carprice"
                  value={formData.carprice}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
                >
                  {loading ? 'Updating...' : 'Update Car'}
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/')}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}