import { useState, useEffect, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger
} from "@/components/ui/alert-dialog";

// NOTE: You'll need to install axios: npm install axios
import axios from "axios";

// Define the structure of a fish listing
interface FishListing {
  _id: string;
  species: string;
  quantity: number;
  price: number;
  description?: string;
  location?: string;
}

// Define the structure for a new listing (without _id)
type NewFishListing = Omit<FishListing, '_id'>;

const api = axios.create({
  baseURL: "/api", // Use the proxy
});

// Add a request interceptor to include the auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // Assuming you store the token in localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export default function FarmerDashboard() {
  const [listings, setListings] = useState<FishListing[]>([]);
  const [formData, setFormData] = useState<Omit<NewFishListing, 'farmer'>>({
    species: "",
    quantity: 0,
    price: 0,
    description: "",
    location: "",
  });
  const [error, setError] = useState<string | null>(null);

  // Fetch the farmer's listings when the component mounts
  useEffect(() => {
    const fetchListings = async () => {
      try {
        // NOTE: This assumes you have a way to get the current user's ID.
        // A route like GET /api/listings/me would be ideal, which uses the token to identify the user.
        // For now, we'll use the existing GET /api/listings and filter, which is less efficient.
        // Or, if you store the user object after login, you could use:
        // const user = JSON.parse(localStorage.getItem('user'));
        // const response = await api.get(`/listings/farmer/${user.id}`);
        const response = await api.get("/listings"); // Placeholder until user-specific route is confirmed
        // This should be replaced with a dedicated endpoint for "my listings"
        setListings(response.data);
      } catch (err) {
        console.error("Failed to fetch listings:", err);
        setError("Could not load your listings. Please try again later.");
      }
    };

    fetchListings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await api.post<FishListing>("/listings", formData);
      setListings([response.data, ...listings]); // Add new listing to the top
      // Reset form
      setFormData({ species: "", quantity: 0, price: 0, description: "", location: "" });
    } catch (err: any) {
      console.error("Failed to create listing:", err);
      setError(err.response?.data?.message || "An error occurred while creating the listing.");
    }
  };

  const handleDelete = async (listingId: string) => {
    try {
      await api.delete(`/listings/${listingId}`);
      setListings(listings.filter((listing) => listing._id !== listingId));
    } catch (err: any) {
      console.error("Failed to delete listing:", err);
      setError(err.response?.data?.message || "An error occurred while deleting the listing.");
    }
  };

  return (
    <div className="container mx-auto p-4 grid md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Add New Fish Listing</CardTitle>
            <CardDescription>Fill out the form to add a new item to your stock.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="species">Fish Species</Label>
                <Input id="species" name="species" value={formData.species} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity (in kg)</Label>
                <Input id="quantity" name="quantity" type="number" value={formData.quantity} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (per kg)</Label>
                <Input id="price" name="price" type="number" value={formData.price} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" name="location" value={formData.location} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" value={formData.description} onChange={handleChange} />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-full">Add Listing</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Your Current Listings</h2>
        <div className="space-y-4">
          {listings.length > 0 ? (
            listings.map((listing) => (
              <Card key={listing._id}>
                <CardHeader>
                  <CardTitle>{listing.species}</CardTitle>
                  <CardDescription>Location: {listing.location || 'N/A'}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p><strong>Quantity:</strong> {listing.quantity} kg</p>
                  <p><strong>Price:</strong> ${listing.price} / kg</p>
                  {listing.description && <p className="mt-2 text-sm text-muted-foreground">{listing.description}</p>}
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                    {/* Add Edit and Delete buttons here */}
                    <Button variant="outline">Edit</Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive">Delete</Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete your "{listing.species}" listing.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(listing._id)}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </CardFooter>
              </Card>
            ))
          ) : (
            <p>You have no active listings. Add one using the form!</p>
          )}
        </div>
      </div>
    </div>
  );
}