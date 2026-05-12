"use client";

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-white py-32 px-6">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight">Cookie Policy</h1>
          <p className="text-xl text-gray-500 font-medium leading-relaxed">
            How we use cookies to improve your experience on Minematelferti.
          </p>
        </div>

        <div className="prose prose-gray max-w-none space-y-12 text-gray-600 leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-2xl font-black text-gray-900">1. What are cookies?</h2>
            <p>
              Cookies are small text files that are stored on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-black text-gray-900">2. How we use cookies</h2>
            <p>
              We use cookies to understand how you use our website and to improve your experience. This includes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Keeping you signed in to your MF Online portal.</li>
              <li>Understanding how you navigate through our market reports.</li>
              <li>Providing you with personalized market alerts and content.</li>
              <li>Measuring the effectiveness of our marketing campaigns.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-black text-gray-900">3. Types of cookies we use</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-gray-50 rounded-3xl space-y-2">
                <h4 className="font-bold text-gray-900">Essential Cookies</h4>
                <p className="text-sm">Necessary for the website to function, such as authentication and security.</p>
              </div>
              <div className="p-8 bg-gray-50 rounded-3xl space-y-2">
                <h4 className="font-bold text-gray-900">Analytical Cookies</h4>
                <p className="text-sm">Help us understand how visitors interact with our site by collecting anonymous data.</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-black text-gray-900">4. Managing cookies</h2>
            <p>
              Most web browsers allow some control of most cookies through the browser settings. To find out more about cookies, including how to see what cookies have been set, visit www.aboutcookies.org or www.allaboutcookies.org.
            </p>
          </section>
        </div>

        <div className="pt-12 border-t border-gray-100 text-xs text-gray-400 font-medium">
          Last updated: May 2026
        </div>
      </div>
    </div>
  );
}
