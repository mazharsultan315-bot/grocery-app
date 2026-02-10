import { Button } from '@/components/ui';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">About FreshCart</h1>

      <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p>
            FreshCart is dedicated to making healthy eating convenient and accessible to everyone. We believe that fresh, quality groceries should be just a click away, delivered straight to your door.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Fresh produce handpicked for quality</li>
            <li>Fast and reliable delivery (24-48 hours)</li>
            <li>Competitive pricing and regular promotions</li>
            <li>Wide selection of premium products</li>
            <li>Excellent customer service</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment</h2>
          <p>
            We are committed to sustainability and supporting local farmers. Every product in our store is carefully selected to ensure freshness, quality, and ethical sourcing.
          </p>
        </section>

        <div className="bg-green-50 p-8 rounded-lg border-l-4 border-green-600">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Get Started Today</h3>
          <p className="text-gray-700 mb-4">
            Browse our selection of fresh groceries and enjoy the convenience of online shopping with FreshCart.
          </p>
          <Link href="/products">
            <Button>Shop Now</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
