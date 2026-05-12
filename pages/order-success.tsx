import { useRouter } from 'next/router';
import Link from 'next/link';

export default function OrderSuccess() {
  const router = useRouter();

  return (
    <div className="container mx-auto px-4 py-12 pt-20 sm:pt-24">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <svg
            className="w-16 h-16 text-accent mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        
        <h1 className="text-3xl font-bold text-dark mb-4">Thank You for Ordering at Khudee Cafe!</h1>
        <p className="text-dark/70 mb-8">
          Your order has been received and is being prepared. 
          We'll notify you when it's ready for pickup.
        </p>
        
        <div className="space-y-4">
          <Link
            href="/menu"
            className="inline-block bg-peach text-dark px-8 py-3 rounded-full hover:bg-peach/80 transition-colors"
          >
            Order Again
          </Link>
          <div>
            <button
              onClick={() => router.push('/')}
              className="text-dark hover:text-accent transition-colors"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 