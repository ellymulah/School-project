import { useOffline } from '@/contexts/OfflineContext';
import { Button } from '@/components/ui/button';
import { Wifi, WifiOff, Cloud, CloudOff } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

export function OfflineToggle() {
  const { isOffline, isOnline, toggleOfflineMode } = useOffline();
  const { toast } = useToast();

  const handleToggle = () => {
    toggleOfflineMode();
    toast({
      title: isOffline ? "Online Mode Activated" : "Offline Mode Activated",
      description: isOffline
        ? "You can now access live data from the server"
        : "Viewing cached data. No internet connection required.",
      duration: 3000,
    });
  };

  return (
    <div className="flex items-center gap-2">
      {!isOnline && (
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <WifiOff className="w-3 h-3" />
          No connection
        </span>
      )}

      <Button
        variant={isOffline ? "secondary" : "outline"}
        size="sm"
        onClick={handleToggle}
        className="gap-2"
        title={isOffline
          ? "Click to switch to online mode and fetch live data"
          : "Click to view cached data without internet"}
      >
        {isOffline ? (
          <>
            <CloudOff className="w-4 h-4" />
            <span className="hidden sm:inline">Offline Mode</span>
          </>
        ) : (
          <>
            <Cloud className="w-4 h-4" />
            <span className="hidden sm:inline">Online</span>
          </>
        )}
      </Button>
    </div>
  );
}
