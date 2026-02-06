import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

export default function VerifyEmail() {
  const [, setLocation] = useLocation();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (!token) {
      setStatus('error');
      setMessage('No verification token provided');
      return;
    }

    fetch(`/api/auth/verify-email?token=${token}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setStatus('error');
          setMessage(data.error);
        } else {
          setStatus('success');
          setMessage(data.message || 'Email verified successfully!');
        }
      })
      .catch(() => {
        setStatus('error');
        setMessage('An error occurred while verifying your email');
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Email Verification</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          {status === 'loading' && (
            <>
              <Loader2 className="h-16 w-16 animate-spin text-blue-600 mx-auto" />
              <p className="text-gray-600">Verifying your email...</p>
            </>
          )}
          
          {status === 'success' && (
            <>
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
              <div>
                <p className="text-green-600 font-medium text-lg">{message}</p>
                <p className="text-gray-600 mt-2">
                  Great! Now choose a plan to start receiving your weekly safety minutes.
                </p>
              </div>
              <Button 
                data-testid="button-go-to-dashboard"
                onClick={() => setLocation('/choose-plan')}
                className="w-full bg-[#1e3a5f] hover:bg-[#152d4a]"
              >
                Choose Your Plan →
              </Button>
            </>
          )}
          
          {status === 'error' && (
            <>
              <XCircle className="h-16 w-16 text-red-500 mx-auto" />
              <div>
                <p className="text-red-600 font-medium text-lg">{message}</p>
                <p className="text-gray-600 mt-2">
                  The verification link may have expired or already been used.
                </p>
              </div>
              <div className="space-y-2">
                <Link href="/auth">
                  <Button 
                    data-testid="button-login"
                    variant="outline" 
                    className="w-full"
                  >
                    Login to request a new link
                  </Button>
                </Link>
                <Link href="/">
                  <Button 
                    data-testid="button-home"
                    variant="ghost" 
                    className="w-full"
                  >
                    Back to Home
                  </Button>
                </Link>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
