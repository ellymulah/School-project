import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/Logo';
import { useToast } from '@/components/ui/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Phone,
  Info,
  Send
} from 'lucide-react';
import axios from 'axios';

export function SMSUploadPage() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const api = axios.create({
    baseURL: "/api",
  });

  const handleSimulate = async () => {
    if (!phone || !message) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter both phone number and message"
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await api.post('/sms/simulate', {
        phone,
        message
      });

      setResult(response.data);

      if (response.data.success) {
        toast({
          title: "Success!",
          description: "Your fish listing has been created via SMS simulation"
        });
      } else {
        toast({
          variant: "destructive",
          title: "Failed",
          description: response.data.message
        });
      }
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Failed to process SMS";
      setResult({
        success: false,
        message: errorMsg,
        help: err.response?.data?.help
      });
      toast({
        variant: "destructive",
        title: "Error",
        description: errorMsg
      });
    } finally {
      setLoading(false);
    }
  };

  const exampleMessages = [
    'FISH Tilapia 100 250 Budalangi West',
    'FISH Catfish 50 350 Budalangi East',
    'FISH Nile-Tilapia 200 280'
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16">
          <Link to="/">
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/marketplace">Marketplace</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/login">Log In</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto py-8 max-w-4xl">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            SMS Listing Upload
          </h1>
          <p className="text-muted-foreground">
            Create fish listings by sending SMS messages - no internet required!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* How It Works */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="w-5 h-5" />
                How It Works
              </CardTitle>
              <CardDescription>
                Upload fish listings using simple SMS messages
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div>
                    <p className="font-medium">Register Your Phone</p>
                    <p className="text-sm text-muted-foreground">
                      Add your phone number to your farmer account
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div>
                    <p className="font-medium">Send SMS</p>
                    <p className="text-sm text-muted-foreground">
                      Text your listing details in the correct format
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-medium">Get Confirmation</p>
                    <p className="text-sm text-muted-foreground">
                      Receive SMS confirmation when listing is live
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">SMS Format:</h4>
                <div className="bg-muted p-3 rounded-md font-mono text-sm">
                  FISH &lt;species&gt; &lt;quantity&gt; &lt;price&gt; &lt;location&gt;
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  * Location is optional (defaults to Budalangi)
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Examples:</h4>
                <div className="space-y-2">
                  {exampleMessages.map((example, index) => (
                    <div
                      key={index}
                      className="bg-muted p-2 rounded text-sm font-mono cursor-pointer hover:bg-muted/80"
                      onClick={() => setMessage(example)}
                    >
                      {example}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Click an example to use it
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Test/Simulate SMS */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Test SMS Upload
              </CardTitle>
              <CardDescription>
                Simulate sending an SMS to create a listing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex gap-2">
                  <Phone className="w-4 h-4 mt-3 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+254712345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Use a phone number from sample data: +254712345601
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">SMS Message</Label>
                <Textarea
                  id="message"
                  placeholder="FISH Tilapia 100 250 Budalangi West"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                />
              </div>

              <Button
                onClick={handleSimulate}
                disabled={loading}
                className="w-full gap-2"
              >
                <Send className="w-4 h-4" />
                {loading ? 'Processing...' : 'Simulate SMS Upload'}
              </Button>

              {result && (
                <div
                  className={`p-4 rounded-lg border ${
                    result.success
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {result.success ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-sm">
                        {result.success ? 'Success!' : 'Failed'}
                      </p>
                      <p className="text-sm mt-1">{result.message}</p>
                      {result.listing && (
                        <div className="mt-3 p-3 bg-background rounded border text-xs space-y-1">
                          <p><strong>Species:</strong> {result.listing.species}</p>
                          <p><strong>Quantity:</strong> {result.listing.quantity} kg</p>
                          <p><strong>Price:</strong> KES {result.listing.price}/kg</p>
                          <p><strong>Location:</strong> {result.listing.location}</p>
                        </div>
                      )}
                      {result.help && (
                        <pre className="mt-2 text-xs whitespace-pre-wrap font-mono bg-background p-2 rounded">
                          {result.help}
                        </pre>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Benefits Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Why Use SMS Upload?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium mb-1">Works Offline</h4>
                <p className="text-sm text-muted-foreground">
                  No internet connection needed - just SMS
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium mb-1">Simple & Fast</h4>
                <p className="text-sm text-muted-foreground">
                  Create listings in seconds with a text message
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium mb-1">Instant Confirmation</h4>
                <p className="text-sm text-muted-foreground">
                  Get SMS confirmation when listing goes live
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
