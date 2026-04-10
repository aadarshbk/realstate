import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Property from '@/lib/models/Property';
import { getAuthUser } from '@/lib/auth';

const sampleProperties = [
  {
    propertyId: 'PROP-001',
    name: 'Modern Downtown Apartment',
    address: '123 Main Street, New York, NY 10001',
    price: 850000,
    description: 'Luxurious 2-bedroom apartment in the heart of downtown with stunning city views.',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
  },
  {
    propertyId: 'PROP-002',
    name: 'Suburban Family Home',
    address: '456 Oak Avenue, Los Angeles, CA 90001',
    price: 1250000,
    description: 'Spacious 4-bedroom family home with a large backyard and swimming pool.',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
  },
  {
    propertyId: 'PROP-003',
    name: 'Cozy Studio Loft',
    address: '789 Pine Street, San Francisco, CA 94102',
    price: 650000,
    description: 'Charming studio loft in a trendy neighborhood, perfect for young professionals.',
    bedrooms: 1,
    bathrooms: 1,
    sqft: 650,
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
  },
  {
    propertyId: 'PROP-004',
    name: 'Beachfront Condo',
    address: '321 Ocean Drive, Miami, FL 33139',
    price: 950000,
    description: 'Stunning beachfront condo with direct access to the beach and ocean views.',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1400,
    imageUrl: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=400',
  },
  {
    propertyId: 'PROP-005',
    name: 'Mountain Retreat Cabin',
    address: '654 Mountain Road, Aspen, CO 81611',
    price: 1800000,
    description: 'Beautiful cabin with panoramic mountain views, hot tub, and ski-in/ski-out access.',
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400',
  },
  {
    propertyId: 'PROP-006',
    name: 'Historic Brownstone',
    address: '987 Beacon Street, Boston, MA 02108',
    price: 2200000,
    description: 'Elegant historic brownstone with original details and modern updates.',
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 3200,
    imageUrl: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?w=400',
  },
];

// GET /api/properties - List all properties
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const properties = await Property.find().sort({ createdAt: -1 });

    return NextResponse.json({ properties }, { status: 200 });
  } catch (error) {
    console.error('Get properties error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/properties/seed - Seed sample properties
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    if (action === 'seed') {
      // Clear existing properties and insert sample data
      await Property.deleteMany({});
      const properties = await Property.insertMany(sampleProperties);

      return NextResponse.json(
        { message: 'Properties seeded successfully', count: properties.length },
        { status: 201 }
      );
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Seed properties error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
