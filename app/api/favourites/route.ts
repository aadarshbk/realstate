import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Favourite from '@/lib/models/Favourite';
import { getAuthUser } from '@/lib/auth';
import { addFavouriteSchema } from '@/lib/validation';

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

    const favourites = await Favourite.find({ userId: user.userId })
      .sort({ createdAt: -1 });

    return NextResponse.json({ favourites }, { status: 200 });
  } catch (error) {
    console.error('Get favourites error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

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

    const body = await req.json();
    
    const validation = addFavouriteSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.errors },
        { status: 400 }
      );
    }

    const { propertyId, propertyName, propertyAddress, propertyPrice } = validation.data;

    const existingFavourite = await Favourite.findOne({
      userId: user.userId,
      propertyId,
    });

    if (existingFavourite) {
      return NextResponse.json(
        { error: 'Property already in favourites' },
        { status: 409 }
      );
    }

    const favourite = await Favourite.create({
      userId: user.userId,
      propertyId,
      propertyName,
      propertyAddress,
      propertyPrice,
    });

    return NextResponse.json(
      { message: 'Added to favourites', favourite },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Add favourite error:', error);
    if (error.code === 11000) {
      return NextResponse.json(
        { error: 'Property already in favourites' },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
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
    const propertyId = searchParams.get('propertyId');

    if (!propertyId) {
      return NextResponse.json(
        { error: 'Property ID is required' },
        { status: 400 }
      );
    }

    const result = await Favourite.findOneAndDelete({
      userId: user.userId,
      propertyId,
    });

    if (!result) {
      return NextResponse.json(
        { error: 'Favourite not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Removed from favourites' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Remove favourite error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
