import React from 'react';
import { usePWA } from '@/hooks/use-pwa';
import { Button } from '@/components/ui/button';
import { clearAppCache } from '@/hooks/use-pwa';

export default function AppInfoPage() {
  const { isOnline, isIOS, isAndroid, isInstalled, cacheSize } = usePWA();
  const [isClearing, setIsClearing] = React.useState(false);

  const handleClearCache = async () => {
    setIsClearing(true);
    try {
      await clearAppCache();
      alert('Cache cleared successfully. Please reload the page.');
      window.location.reload();
    } catch (error) {
      console.error('Error clearing cache:', error);
      alert('Failed to clear cache. Please try again.');
    } finally {
      setIsClearing(false);
    }
  };

  const cacheSizeMB = (cacheSize / (1024 * 1024)).toFixed(2);

  return (
    <div className="container max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">App Information</h1>

      {/* Installation Status */}
      <div className="space-y-4 mb-8">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h2 className="font-semibold text-lg mb-2">Installation Status</h2>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Installed:</strong>{' '}
              <span className={isInstalled ? 'text-green-600' : 'text-gray-600'}>
                {isInstalled ? '✓ Yes' : '✗ No'}
              </span>
            </p>
            <p>
              <strong>Online:</strong>{' '}
              <span className={isOnline ? 'text-green-600' : 'text-red-600'}>
                {isOnline ? '✓ Yes' : '✗ No'}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Device Information */}
      <div className="space-y-4 mb-8">
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h2 className="font-semibold text-lg mb-2">Device Information</h2>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Device Type:</strong>{' '}
              {isIOS ? 'iOS (iPhone/iPad)' : isAndroid ? 'Android' : 'Other'}
            </p>
            <p>
              <strong>User Agent:</strong>{' '}
              <code className="bg-white p-1 rounded text-xs break-all">
                {typeof navigator !== 'undefined'
                  ? navigator.userAgent.substring(0, 50) + '...'
                  : 'N/A'}
              </code>
            </p>
          </div>
        </div>
      </div>

      {/* Cache Information */}
      <div className="space-y-4 mb-8">
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <h2 className="font-semibold text-lg mb-4">Cache Information</h2>
          <div className="space-y-2 text-sm mb-4">
            <p>
              <strong>Cache Size:</strong> {cacheSizeMB} MB
            </p>
            <p className="text-gray-600">
              The app stores data locally for faster loading and offline access.
            </p>
          </div>
          <Button
            onClick={handleClearCache}
            disabled={isClearing}
            variant="outline"
            className="w-full"
          >
            {isClearing ? 'Clearing...' : 'Clear Cache'}
          </Button>
        </div>
      </div>

      {/* Installation Instructions */}
      {!isInstalled && (
        <div className="space-y-4 mb-8">
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h2 className="font-semibold text-lg mb-2">How to Install</h2>
            {isIOS ? (
              <div className="text-sm space-y-2">
                <p>
                  <strong>For iPhone/iPad:</strong>
                </p>
                <ol className="list-decimal list-inside space-y-1 ml-2">
                  <li>Tap the Share button at the bottom</li>
                  <li>Scroll down and tap &quot;Add to Home Screen&quot;</li>
                  <li>Choose a name and tap &quot;Add&quot;</li>
                </ol>
              </div>
            ) : isAndroid ? (
              <div className="text-sm space-y-2">
                <p>
                  <strong>For Android:</strong>
                </p>
                <ol className="list-decimal list-inside space-y-1 ml-2">
                  <li>Tap the menu button (⋮)</li>
                  <li>Tap &quot;Install app&quot; or &quot;Add to Home Screen&quot;</li>
                  <li>Confirm the installation</li>
                </ol>
              </div>
            ) : (
              <div className="text-sm space-y-2">
                <p>
                  <strong>For Other Devices:</strong>
                </p>
                <ol className="list-decimal list-inside space-y-1 ml-2">
                  <li>Look for an install option in your browser menu</li>
                  <li>Or create a bookmark/shortcut to this page</li>
                </ol>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Offline Capability */}
      <div className="space-y-4">
        <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
          <h2 className="font-semibold text-lg mb-2">Offline Capability</h2>
          <p className="text-sm text-gray-600 mb-4">
            This app can work offline once you&apos;ve visited pages. We cache
            essential resources so you can access them even without internet.
          </p>
          <ul className="text-sm space-y-1 ml-4">
            <li>✓ View previously loaded pages</li>
            <li>✓ Access cached content</li>
            <li>✓ Fast loading from local cache</li>
            <li>✗ Cannot load new content without internet</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
