import React, { useState } from 'react';

const HelpCenter = () => {
  const [activeTab, setActiveTab] = useState('Principles and Values');

  const navigationItems = [
    'Principles and Values',
    'FAQs',
    'Postal Address',
    'Customer Support',
    'Return & Refund Policy',
    'Privacy Policy',
    'Cancellation Policy',
    'Terms & Conditions'
  ];

  const companyValues = [
    {
      title: 'Integrity',
      description: 'KEM is committed to honest and fair business practices, maintaining the highest ethical standards in all business dealings.'
    },
    {
      title: 'Openness',
      description: 'We are committed to acting with candor, communicating openly, making transparent decisions, and building trusting relationships.'
    },
    {
      title: 'Excellence',
      description: 'We pursue excellence, continuously improving our products and services to exceed customer expectations.'
    },
    {
      title: 'Teamwork',
      description: 'We believe in the power of collaboration, working together to achieve common goals.'
    },
    {
      title: 'Innovation',
      description: 'We encourage innovative thinking and continuously seek better solutions.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header - border-b removed */}
        <header className="flex flex-col md:flex-row justify-between items-center bg-white shadow-sm p-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Help Center</h1>
            <p className="text-gray-600">We are here to help</p>
          </div>
          <div className="text-right mt-4 md:mt-0">
            <p className="font-medium text-gray-700">24/7 Customer Support</p>
            <p className="text-xl font-bold text-[#04ad2c]">7799962199</p>
          </div>
        </header>

        <div className="flex flex-col md:flex-row mt-6 bg-white shadow rounded-lg overflow-hidden">
          {/* Navigation */}
          <nav className="w-full md:w-64 bg-gray-50 p-4 border-r">
            <ul className="space-y-2">
              {navigationItems.map((item, index) => (
                <li
                  key={index}
                  className={`p-3 rounded-md cursor-pointer transition-colors ${
                    activeTab === item
                      ? 'bg-[#fb6f04] text-white font-medium'
                      : 'hover:bg-gray-200 text-gray-700'
                  }`}
                  onClick={() => setActiveTab(item)}
                >
                  {item}
                </li>
              ))}
            </ul>
          </nav>

          {/* Main Content */}
          <main className="flex-1 p-6">
            {/* Principles and Values */}
            {activeTab === 'Principles and Values' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Core Values</h2>
                <div className="space-y-6">
                  {companyValues.map((value, index) => (
                    <div key={index} className="pb-4"> {/* Removed border-b */}
                      <h3 className="text-xl font-semibold text-gray-800">{value.title}</h3>
                      <p className="text-gray-600 mt-1">{value.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {activeTab === 'FAQs' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {[
                    { q: 'What is Kissan eMart?', a: 'It’s a one-stop agri-commerce platform for farmers and agri-businesses.' },
                    { q: 'How to register?', a: 'Sign up using your name, email, and password.' },
                    { q: 'What products are available?', a: 'Seeds, fertilizers, pesticides, tools, animal feed, and more.' },
                    { q: 'How to place an order?', a: 'Add items to cart, enter shipping details, and complete payment.' },
                    { q: 'What payment options are available?', a: 'Debit/Credit cards, net banking, and digital wallets.' },
                    { q: 'What is the delivery time?', a: 'Usually 4–6 working days.' },
                    { q: 'Can I track my order?', a: 'Yes, via email notifications and your account dashboard.' },
                    { q: 'What if I receive a damaged or wrong item?', a: 'Contact support for return or replacement.' },
                    { q: 'How can I reach customer support?', a: 'Call 7799962199 or email support@kissanemart.com.' },
                    { q: 'Are there offers and discounts?', a: 'Yes, regularly—check the website or subscribe to updates.' }
                  ].map((faq, i) => (
                    <div key={i} className="pb-4"> {/* Removed border-b */}
                      <h3 className="font-semibold text-lg text-gray-800">{i + 1}. {faq.q}</h3>
                      <p className="text-gray-600 mt-2">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Postal Address */}
            {activeTab === 'Postal Address' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Postal Address</h2>
                <div className="bg-gray-50 p-5 rounded-md">
                  <h3 className="font-semibold text-lg text-gray-800">Head Office</h3>
                  <p className="text-gray-600 mt-2 whitespace-pre-line">
                    Kissan E‑Mart
                    c/o Kissan Agri Mall Pvt Ltd
                    BMA Towers, D.No.202, 2nd Floor
                    Opp. Reliance Smart, Vanasthalipuram
                    Hyderabad, Telangana – 500070
                    India
                  </p>
                  <div className="mt-4 text-gray-600">
                    <p><strong>Website:</strong> <a href="https://kissanemart.com" className="text-blue-600">kissanemart.com</a></p>
                    <p><strong>Phone:</strong> 7799962199</p>
                    <p><strong>Email:</strong> <a href="mailto:support@kissanemart.com" className="text-blue-600">support@kissanemart.com</a></p>
                    <p><strong>Working Hours:</strong> 10 AM – 6 PM, Monday - Saturday</p>
                  </div>
                </div>
              </div>
            )}

            {/* Customer Support */}
            {activeTab === 'Customer Support' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Support</h2>
                <div className="bg-blue-50 p-6 rounded-md border border-blue-200 leading-relaxed">
                  <p className="text-gray-700 mb-4">
                    Need help with your order, product details, or services? Our support team is here.
                  </p>
                  <p className="text-gray-700 mb-2"><strong>Call Us:</strong> 7799962199</p>
                  <p className="text-gray-700 mb-4"><strong>Email:</strong> <a href="mailto:support@kissanemart.com" className="text-blue-600">support@kissanemart.com</a></p>
                  <p className="text-gray-700 mb-4"><strong>Support Hours:</strong> Monday to Saturday, 10AM - 6PM</p>
                  <p className="text-gray-700">
                    Whether it’s a product query, return request, or general help, feel free to reach out. We’re happy to support your farming journey!
                  </p>
                </div>
              </div>
            )}

            {/* Return & Refund Policy */}
            {activeTab === 'Return & Refund Policy' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Return & Refund Policy</h2>
                <div className="prose max-w-none text-gray-700 space-y-4">
                  <p><strong>KISSANEMART.com's Return and Exchange Policy offers no return of goods once delivered...</strong></p>
                  <ol className="list-decimal list-inside space-y-2">
                    <li>All items must be unused and in their original condition...</li>
                    <li>Exchanges allowed only if your address is serviceable...</li>
                    <li>If purchase included a free gift/offer, all must be returned...</li>
                    <li>If self‐shipping, pack securely...</li>
                    <li>Perishable goods like seeds and flowers are not returnable if opened or damaged.</li>
                    <li>Products must be returned within 7 days of delivery...</li>
                  </ol>

                  <h3 className="text-xl font-semibold mt-6">Refunds (if applicable)</h3>
                  <p>Once your return is received and inspected...</p>

                  <h3 className="text-xl font-semibold mt-6">Late or missing refunds</h3>
                  <p>Check your bank account... contact <a href="mailto:info@kissanemart.com" className="text-blue-600">info@kissanemart.com</a> if issue persists.</p>

                  <h3 className="text-xl font-semibold mt-6">Exchanges</h3>
                  <p>We replace items... send to Kissan E-Mart Pvt Ltd, BMA Towers... Telangana – 500070</p>

                  <h3 className="text-xl font-semibold mt-6">Governing Law</h3>
                  <p>Governed by laws of India... courts at Hyderabad...</p>

                  <h3 className="text-xl font-semibold mt-6">Shipping</h3>
                  <p>Mail return to above address... shipping cost is on you.</p>
                </div>
              </div>
            )}

            {/* Privacy Policy */}
            {activeTab === 'Privacy Policy' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Privacy Policy</h2>
                <div className="prose max-w-none text-gray-700 space-y-4">
                  <p>We are committed to being honest and transparent. This policy may change without notice...</p>

                  <h3 className="text-xl font-semibold">1. Information Collection</h3>
                  <p>We collect personal details... browsing is possible without registering...</p>

                  <h3 className="text-xl font-semibold">2. Use of Information</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Process orders and payments</li>
                    <li>Resolve issues and improve services</li>
                    <li>Share offers and updates</li>
                    <li>Detect fraud and ensure platform safety</li>
                  </ul>

                  <h3 className="text-xl font-semibold">3. Data Sharing</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>With affiliates for security</li>
                    <li>With banks for financial services</li>
                    <li>In legal matters or business transitions</li>
                  </ul>

                  <h3 className="text-xl font-semibold">4. External Links</h3>
                  <p>Not responsible for third‑party site practices.</p>

                  <h3 className="text-xl font-semibold">5. Security</h3>
                  <p>We use secure systems to protect your info.</p>

                  <h3 className="text-xl font-semibold">6. Consent</h3>
                  <p>By using this site, you consent to data collection and usage.</p>

                  <h3 className="text-xl font-semibold">7. Opt-Out</h3>
                  <p>Email <a href="mailto:info@kissanemart.com" className="text-blue-600">info@kissanemart.com</a> to stop promo emails.</p>

                  <h3 className="text-xl font-semibold">8. Grievance Officer</h3>
                  <p><strong>Name:</strong> Keerthana</p>
                  <p><strong>Address:</strong> BMA Towers... Hyderabad 500070</p>
                  <p><strong>Email:</strong> <a href="mailto:info@kissanemart.com" className="text-blue-600">info@kissanemart.com</a></p>
                  <p><strong>Hours:</strong> Mon-Sat, 10AM-6PM</p>
                </div>
              </div>
            )}

            {/* Cancellation Policy */}
            {activeTab === 'Cancellation Policy' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Cancellation Policy</h2>
                <div className="prose max-w-none text-gray-700 space-y-4">
                  <p>We are committed to being honest and transparent...</p>

                  <h3 className="text-xl font-semibold">1. Information Collection</h3>
                  <p>We collect personal details... browsing without register...</p>

                  <h3 className="text-xl font-semibold">2. Use of Information</h3>
                  <p>Your data helps us:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Process orders and payments</li>
                    <li>Resolve issues...</li>
                  </ul>

                  <h3 className="text-xl font-semibold">3. Data Sharing</h3>
                  <p>We may share </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>With affiliates...</li>
                  </ul>

                  <h3 className="text-xl font-semibold">4. External Links</h3>
                  <p>Not responsible for third‑party privacy practices.</p>

                  <h3 className="text-xl font-semibold">5. Security</h3>
                  <p>We use secure systems...</p>

                  <h3 className="text-xl font-semibold">6. Consent</h3>
                  <p>By using this site, you consent...</p>

                  <h3 className="text-xl font-semibold">7. Opt-Out</h3>
                  <p>Email: <a href="mailto:info@kissanemart.com" className="text-blue-600">info@kissanemart.com</a></p>

                  <h3 className="text-xl font-semibold">8. Grievance Officer</h3>
                  <p><strong>Name:</strong> Keerthana K</p>
                  <p><strong>Address:</strong> BMA Towers... Hyderabad</p>
                  <p><strong>Email:</strong> <a href="mailto:info@kissanemart.com" className="text-blue-600">info@kissanemart.com</a></p>
                  <p><strong>Hours:</strong> Mon-Sat, 10AM-6PM</p>
                </div>
              </div>
            )}

            {/* Terms & Conditions */}
            {activeTab === 'Terms & Conditions' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Terms & Conditions</h2>
                <div className="prose max-w-none text-gray-700 space-y-4">
                  <h3 className="text-xl font-semibold">1. Introduction</h3>
                  <p>www.kissanemart.com is an e‑commerce platform owned by Vector E‑commerce Pvt. Ltd...</p>

                  <h3 className="text-xl font-semibold">2. User Account & Security</h3>
                  <p>You are responsible for your credentials...</p>

                  <h3 className="text-xl font-semibold">3. Services</h3>
                  <p>We provide various agricultural products...</p>

                  <h3 className="text-xl font-semibold">4. Privacy</h3>
                  <p>By using our services, you agree...</p>

                  <h3 className="text-xl font-semibold">5. Limited Use</h3>
                  <p>Content is for personal use...</p>

                  <h3 className="text-xl font-semibold">6. User Conduct</h3>
                  <p>You must not upload illegal content...</p>

                  {/* <h3 className="text-xl font-semibold">7. User Responsibility</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">8. Product Accuracy</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">9. Intellectual Property</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">10. Third‑Party Links</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">11. Warranty & Liability</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">12. Indemnity</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">13. Pricing</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">14. Shipping</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">15. Termination</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">16. Governing Law</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">17. Severability</h3>
                  <p>...</p>

                  <h3 className="text-xl font-semibold">18. Report Abuse</h3>
                  <p>...</p> */}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;