import React, { useState } from 'react';

const TermsAndConditions = () => {
  const [activeSection, setActiveSection] = useState(null);
  
  const toggleSection = (sectionId) => {
    setActiveSection(activeSection === sectionId ? null : sectionId);
  };
  
  const sections = [
    {
      id: 'introduction',
      title: 'Introduction',
      content: 'Welcome to Herbal Medic Nature Leaves Pvt Ltd. These Terms and Conditions govern your use of the Herbal Medic Nature Leaves platform and services offered through our website and mobile applications. By accessing or using our services, you agree to be bound by these Terms and Conditions. Please read them carefully before proceeding to use our services.'
    },
    {
      id: 'definitions',
      title: 'Definitions',
      content: 'In these Terms and Conditions, "Herbal Medic Nature Leaves Pvt Ltd", "Herbal Medic Nature Leaves", "we", "us", and "our" refer toHerbal Medic Nature Leaves Private Limited and its subsidiaries and affiliates. "You" and "your" refer to the user or viewer of our website or services. "Services" refers to all features, applications, content, and other services provided by Shaakhi Pvt Ltd. "Content" refers to all information, text, graphics, photos, videos, and other materials uploaded, downloaded, or appearing on our services.'
    },
    {
      id: 'account',
      title: 'Account Registration',
      content: 'To access certain features of our Services, you may need to create an account. When registering, you must provide accurate and complete information. You are responsible for safeguarding your password and for all activities that occur under your account. You agree to notify Shaakhi Pvt Ltd immediately of any unauthorized use of your account. Shaakhi Pvt Ltd cannot and will not be liable for any loss or damage arising from your failure to comply with the above requirements.'
    },
    {
      id: 'usage',
      title: 'Acceptable Use',
      content: 'You agree to use the Services only for lawful purposes and in accordance with these Terms and Conditions. You agree not to use the Services in any way that could damage, disable, overburden, or impair the Services or interfere with any other party\'s use of the Services. You may not obtain or attempt to obtain any materials or information through any means not intentionally made available through the Services.'
    },
    {
      id: 'content',
      title: 'User Content',
      content: 'Our Services may allow you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material. You are responsible for the Content that you post to the Services, including its legality, reliability, and appropriateness. By posting Content to the Services, you grant us the right and license to use, modify, perform, display, reproduce, and distribute such Content on and through the Services.'
    },
    {
      id: 'intellectual',
      title: 'Intellectual Property',
      content: 'The Services and their original content (excluding Content provided by users), features, and functionality are and will remain the exclusive property of Shaakhi Pvt Ltd and its licensors. The Services are protected by copyright, trademark, and other laws. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Shaakhi Pvt Ltd.'
    },
    {
      id: 'privacy',
      title: 'Privacy Policy',
      content: 'Your use of our Services is also governed by our Privacy Policy, which is incorporated into these Terms and Conditions by reference. Please review our Privacy Policy, which also governs the Services and informs users of our data collection practices.'
    },
    {
      id: 'termination',
      title: 'Termination',
      content: 'We may terminate or suspend your account and bar access to the Services immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms and Conditions. If you wish to terminate your account, you may simply discontinue using the Services or contact us to request account deletion.'
    },
    {
      id: 'limitation',
      title: 'Limitation of Liability',
      content: 'In no event shall Herbal Medic Nature Leaves Pvt Ltd, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Services.'
    },
    {
      id: 'disclaimer',
      title: 'Disclaimer',
      content: 'Your use of the Services is at your sole risk. The Services are provided on an "AS IS" and "AS AVAILABLE" basis. The Services are provided without warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement or course of performance.'
    },
    {
      id: 'changes',
      title: 'Changes to Terms',
      content: 'We reserve the right to modify or replace these Terms and Conditions at any time. We will provide notice of any changes by posting the new Terms and Conditions on this page. You are advised to review these Terms and Conditions periodically for any changes. Changes to the Terms and Conditions are effective when they are posted on this page.'
    },
    {
      id: 'governing',
      title: 'Governing Law',
      content: 'These Terms and Conditions shall be governed and construed in accordance with the laws of the jurisdiction in which Shaakhi Pvt Ltd is established, without regard to its conflict of law provisions.'
    },
    {
      id: 'contact',
      title: 'Contact Us',
      content: 'If you have any questions about these Terms and Conditions, please contact us at support@HerbalMedicNatureLeaves.com.'
    }
  ];
  
  return (
    <div className="min-h-screen bg-gray-50 max-w-3xl mx-auto">
      {/* Header */}
      <header className="bg-white ">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 ">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Herbal Medic Nature Leaves Pvt Ltd</h1>
            {/* <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
              Back to Home
            </button> */}
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h2 className="text-2xl font-semibold text-gray-900">Terms and Conditions</h2>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">Last updated: March 08, 2025</p>
            </div>
            
            <div className="border-t border-gray-200">
              <div className="px-4 py-5 sm:p-6">
                <p className="text-gray-700 mb-6">
                  Please read these terms and conditions carefully before using our service.
                </p>
                
                {/* Accordion sections */}
                <div className="space-y-4">
                  {sections.map((section) => (
                    <div key={section.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 flex justify-between items-center focus:outline-none"
                        onClick={() => toggleSection(section.id)}
                      >
                        <span className="font-medium text-gray-900">{section.title}</span>
                        <svg
                          className={`w-5 h-5 text-gray-500 transform ${activeSection === section.id ? 'rotate-180' : ''}`}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                      {activeSection === section.id && (
                        <div className="px-6 py-4 bg-white">
                          <p className="text-gray-700">{section.content}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Agreement section */}
            <div className="px-4 py-5 bg-gray-50 sm:px-6 border-t border-gray-200">
              <div className="flex items-center">
                <input
                  id="agreement"
                  name="agreement"
                  type="checkbox"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label htmlFor="agreement" className="ml-2 block text-sm text-gray-900">
                  I have read and agree to the Terms and Conditions
                </label>
              </div>
              <div className="mt-4">
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed">
                  Accept Terms
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm text-gray-500">© 2025 Herbal Medic Nature Leaves Pvt Ltd. All rights reserved.</p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-sm text-gray-500 hover:text-gray-900">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-900">Terms of Service</a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-900">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TermsAndConditions;