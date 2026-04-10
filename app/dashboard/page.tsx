"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  getFavourites,
  addPropertyToFavourites,
  removeFavourite,
  getProperties,
  seedProperties,
  getStoredUser,
  logout,
  isAuthenticated,
  User,
  Favourite,
  Property,
} from "@/lib/api";
import { Heart, Trash2, Home, User as UserIcon, LogOut, Bed, Bath, Maximize, MapPin, Plus, Sparkles } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [favourites, setFavourites] = useState<Favourite[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingProperties, setIsLoadingProperties] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);
  const [addingToFavourites, setAddingToFavourites] = useState<Set<string>>(new Set());
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }

    const storedUser = getStoredUser();
    setUser(storedUser);
    loadFavourites();
    loadProperties();
  }, [router]);

  const loadFavourites = async () => {
    setIsLoading(true);
    const response = await getFavourites();
    if (response.error) {
      setError(response.error);
    } else if (response.data) {
      setFavourites(response.data.favourites);
    }
    setIsLoading(false);
  };

  const loadProperties = async () => {
    setIsLoadingProperties(true);
    const response = await getProperties();
    if (response.error) {
      setError(response.error);
    } else if (response.data) {
      setProperties(response.data.properties);
    }
    setIsLoadingProperties(false);
  };

  const handleSeedProperties = async () => {
    setError("");
    setSuccess("");
    setIsSeeding(true);

    const response = await seedProperties();

    if (response.error) {
      setError(response.error);
    } else {
      setSuccess(`Seeded ${response.data?.count || 0} properties successfully!`);
      loadProperties();
    }
    setIsSeeding(false);
  };

  const handleToggleFavourite = async (property: Property) => {
    setError("");
    setSuccess("");
    
    const isFavourited = favourites.some(f => f.propertyId === property.propertyId);
    
    setAddingToFavourites(prev => new Set(prev).add(property.propertyId));

    if (isFavourited) {
      // Remove from favourites
      const response = await removeFavourite(property.propertyId);
      if (response.error) {
        setError(response.error);
      } else {
        setSuccess(`${property.name} removed from favourites`);
        loadFavourites();
      }
    } else {
      // Add to favourites
      const response = await addPropertyToFavourites(property);
      if (response.error) {
        setError(response.error);
      } else {
        setSuccess(`${property.name} added to favourites!`);
        loadFavourites();
      }
    }
    
    setAddingToFavourites(prev => {
      const next = new Set(prev);
      next.delete(property.propertyId);
      return next;
    });
  };

  const handleRemoveFavourite = async (propertyId: string) => {
    setError("");
    setSuccess("");

    const response = await removeFavourite(propertyId);

    if (response.error) {
      setError(response.error);
    } else {
      setSuccess("Property removed from favourites");
      loadFavourites();
    }
  };

  const isPropertyFavourited = (propertyId: string) => {
    return favourites.some(f => f.propertyId === propertyId);
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold text-gray-900">RealEstate Portal</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <UserIcon className="h-4 w-4" />
              <span className="font-medium">{user.name}</span>
              <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs capitalize">
                {user.role}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.name}!
          </h2>
          <p className="text-gray-600 mt-1">
            Browse properties and manage your favourites
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {success && (
          <Alert variant="success" className="mb-6">
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        {/* Available Properties Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Available Properties</h3>
              <p className="text-gray-600 mt-1">
                {properties.length === 0 
                  ? "No properties available. Seed some sample properties to get started."
                  : `Browse ${properties.length} available properties and add them to your favourites`}
              </p>
            </div>
            <Button
              onClick={handleSeedProperties}
              disabled={isSeeding}
              variant="outline"
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              {isSeeding ? "Seeding..." : "Seed Sample Properties"}
            </Button>
          </div>

          {isLoadingProperties ? (
            <p className="text-center text-gray-500 py-8">Loading properties...</p>
          ) : properties.length === 0 ? (
            <Card className="shadow-sm">
              <CardContent className="py-12 text-center">
                <Home className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Properties Yet</h4>
                <p className="text-gray-500 mb-4">Click the button above to seed sample properties</p>
                <Button onClick={handleSeedProperties} disabled={isSeeding}>
                  <Plus className="h-4 w-4 mr-2" />
                  {isSeeding ? "Seeding..." : "Seed Properties"}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => {
                const isFavourited = isPropertyFavourited(property.propertyId);
                const isAdding = addingToFavourites.has(property.propertyId);
                
                return (
                  <Card key={property._id} className="shadow-md overflow-hidden flex flex-col">
                    <div className="h-48 bg-gray-200 relative overflow-hidden">
                      {property.imageUrl ? (
                        <img
                          src={property.imageUrl}
                          alt={property.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                          <Home className="h-12 w-12 text-gray-400" />
                        </div>
                      )}
                      <div className="absolute top-2 right-2">
                        <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
                          {property.propertyId}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{property.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {property.address}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {property.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                        <span className="flex items-center gap-1">
                          <Bed className="h-4 w-4" />
                          {property.bedrooms} bd
                        </span>
                        <span className="flex items-center gap-1">
                          <Bath className="h-4 w-4" />
                          {property.bathrooms} ba
                        </span>
                        <span className="flex items-center gap-1">
                          <Maximize className="h-4 w-4" />
                          {property.sqft.toLocaleString()} sqft
                        </span>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <span className="text-xl font-bold text-green-600">
                          ${property.price.toLocaleString()}
                        </span>
                        <Button
                          size="sm"
                          variant={isFavourited ? "secondary" : "default"}
                          onClick={() => handleToggleFavourite(property)}
                          disabled={isAdding}
                          className="gap-2"
                        >
                          <Heart className={`h-4 w-4 ${isFavourited ? "fill-current" : ""}`} />
                          {isAdding ? "Please wait..." : isFavourited ? "Favourited" : "Add to Favourites"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* My Favourites Section */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-500" />
              My Favourites
            </CardTitle>
            <CardDescription>
              {favourites.length === 0
                ? "You haven't added any favourites yet"
                : `You have ${favourites.length} favourite ${
                    favourites.length === 1 ? "property" : "properties"
                  }`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-center text-gray-500 py-8">Loading...</p>
            ) : favourites.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  No favourites yet. Browse properties above and add them!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {favourites.map((favourite) => (
                  <div
                    key={favourite._id}
                    className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {favourite.propertyName}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {favourite.propertyAddress}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-sm font-medium text-green-600">
                            ${favourite.propertyPrice.toLocaleString()}
                          </span>
                          <span className="text-xs text-gray-400">
                            ID: {favourite.propertyId}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          handleRemoveFavourite(favourite.propertyId)
                        }
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
