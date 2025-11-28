import { NextRequest, NextResponse } from 'next/server';
import carDB from '@/lib/db';

// GET - Read all cars or search
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const keyword = searchParams.get('keyword');

    if (keyword) {
      // Search
      const cars = carDB.search(keyword);
      return NextResponse.json(cars);
    } else {
      // Get all
      const cars = carDB.getAll();
      return NextResponse.json(cars);
    }
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cars' },
      { status: 500 }
    );
  }
}

// POST - Create new car
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { carname, carbrand, carmodel, carprice } = body;

    if (!carname || !carbrand || !carmodel || !carprice) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const newCar = carDB.create({ carname, carbrand, carmodel, carprice });
    return NextResponse.json(newCar, { status: 201 });
  } catch (error) {
    console.error('POST Error:', error);
    return NextResponse.json(
      { error: 'Failed to create car' },
      { status: 500 }
    );
  }
}

// PUT - Update car
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, carname, carbrand, carmodel, carprice } = body;

    if (!id || !carname || !carbrand || !carmodel || !carprice) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const updatedCar = carDB.update(id, { carname, carbrand, carmodel, carprice });
    return NextResponse.json(updatedCar);
  } catch (error) {
    console.error('PUT Error:', error);
    return NextResponse.json(
      { error: 'Failed to update car' },
      { status: 500 }
    );
  }
}

// DELETE - Delete car
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      );
    }

    carDB.delete(parseInt(id));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE Error:', error);
    return NextResponse.json(
      { error: 'Failed to delete car' },
      { status: 500 }
    );
  }
}