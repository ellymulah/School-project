import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Logo } from '@/components/Logo';
import { Inbox, Send, Reply } from 'lucide-react';
import axios from 'axios';
import { formatDistanceToNow } from 'date-fns';

// Define interfaces for populated data from the backend
interface PopulatedUser {
  _id: string;
  name: string;
}

interface PopulatedListing {
  _id: string;
  species: string;
}

interface Message {
  _id: string;
  sender: PopulatedUser;
  receiver: PopulatedUser;
  listing: PopulatedListing;
  content: string;
  createdAt: string;
}

// This would ideally come from a global auth context or a decoded JWT
// For now, we'll need to fetch it or assume it's stored.
const MOCK_USER_ID = "some_user_id_from_auth_context"; // Replace with actual user ID logic

const api = axios.create({
  baseURL: "/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        const response = await api.get<Message[]>('/messages');
        setMessages(response.data);
        setError(null);
      } catch (err: any) {
        console.error("Failed to fetch messages:", err);
        setError(err.response?.data?.message || "Could not load your messages.");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  // A real implementation would require the current user's ID to determine direction
  // const { currentUser } = useAuth(); // Example of getting user from context

  return (
    <div className="min-h-screen bg-muted/40">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16">
          <Link to="/">
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild>
              <Link to="/marketplace">Marketplace</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Your Messages
          </h1>
          <p className="text-muted-foreground">
            Conversations with buyers and farmers.
          </p>
        </div>

        <div className="space-y-4">
          {loading && <p>Loading messages...</p>}
          {error && <p className="text-destructive">{error}</p>}
          {!loading && !error && messages.length > 0 ? (
            messages.map((msg) => {
              // In a real app, you'd get the current user's ID from an auth context
              // const isSender = msg.sender._id === currentUser.id;
              // For this example, we'll just display the info
              return (
                <Card key={msg._id}>
                  <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                    <Avatar>
                      <AvatarFallback>{msg.sender.name.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <CardTitle className="text-base font-medium">
                        {msg.sender.name} to {msg.receiver.name}
                      </CardTitle>
                      <CardDescription>
                        Regarding: <Link to="/marketplace" className="text-primary hover:underline">{msg.listing.species}</Link>
                        <span className="mx-2">&middot;</span>
                        {formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-foreground">{msg.content}</p>
                  </CardContent>
                </Card>
              );
            })
          ) : !loading && (
            <div className="text-center py-16 card-elevated">
              <Inbox className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">No messages yet</h3>
              <p className="text-muted-foreground">Contact a farmer on the marketplace to start a conversation.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}