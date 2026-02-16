import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <Link to={createPageUrl('Settings')}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Settings
          </Button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-8 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-[28px] font-bold text-[#2C2C2E] dark:text-white">Privacy Policy</h1>
              <p className="text-[#B0B3B8] dark:text-gray-400">Last updated: February 16, 2026</p>
            </div>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-[15px]">
            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">1. Introduction</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                AgasthyaX ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and services.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">2. Information We Collect</h2>
              <h3 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white mb-2">2.1 Personal Information</h3>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                We collect personal information that you provide directly to us, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>Name and email address</li>
                <li>Account credentials</li>
                <li>Profile information (skin type, medical history)</li>
                <li>Contact information for emergency purposes</li>
              </ul>

              <h3 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white mb-2 mt-4">2.2 Health Information</h3>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                When you use our skin analysis features, we collect:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>Photographs of your skin conditions</li>
                <li>Body location information</li>
                <li>Symptom descriptions and severity ratings</li>
                <li>Current medications and allergies</li>
                <li>Analysis results and AI-generated assessments</li>
              </ul>

              <h3 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white mb-2 mt-4">2.3 Usage Data</h3>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                We automatically collect device information, app usage statistics, crash reports, and performance data to improve our services.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">3. How We Use Your Information</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>Provide AI-powered skin analysis and dermatological insights</li>
                <li>Track your skin condition progress over time</li>
                <li>Facilitate dermatologist verification services</li>
                <li>Send you important updates about your health and account</li>
                <li>Improve our AI models and application features</li>
                <li>Ensure the security and integrity of our services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">4. Data Security</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                We implement industry-standard security measures to protect your personal and health information:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>End-to-end encryption for all health data in transit</li>
                <li>Encrypted storage of sensitive information at rest</li>
                <li>Regular security audits and penetration testing</li>
                <li>Strict access controls and authentication requirements</li>
                <li>HIPAA-compliant data handling procedures</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">5. Data Sharing and Disclosure</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                We do not sell your personal information. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li><strong>With Your Consent:</strong> When you explicitly authorize sharing with healthcare providers or dermatologists</li>
                <li><strong>Service Providers:</strong> With trusted third-party vendors who assist in providing our services (cloud hosting, analytics)</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or governmental regulation</li>
                <li><strong>Safety and Protection:</strong> To protect the rights, property, or safety of AgasthyaX, our users, or the public</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">6. Your Rights and Choices</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                You have the following rights regarding your personal information:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li><strong>Access:</strong> Request a copy of your personal and health data</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your account and associated data</li>
                <li><strong>Export:</strong> Download your data in a portable format</li>
                <li><strong>Opt-Out:</strong> Decline optional data collection for AI improvement</li>
                <li><strong>Restrict Processing:</strong> Limit how we use your information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">7. Children's Privacy</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                AgasthyaX is intended for users aged 13 and older. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">8. International Data Transfers</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">9. Data Retention</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                We retain your personal information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. Analysis history and health data are retained for a minimum of 7 years to support continuity of care and medical record requirements.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">10. Changes to This Policy</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. Your continued use of AgasthyaX after changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">11. Contact Us</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                If you have questions about this Privacy Policy or our data practices, please contact us at:
              </p>
              <div className="mt-4 p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#1A1A1A]">
                <p className="text-[#2C2C2E] dark:text-gray-300"><strong>Email:</strong> privacy@agasthyax.com</p>
                <p className="text-[#2C2C2E] dark:text-gray-300"><strong>Address:</strong> AgasthyaX, Inc., 123 Health Tech Way, San Francisco, CA 94105</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}