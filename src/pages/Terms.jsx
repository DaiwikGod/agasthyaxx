import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Terms() {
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
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-[28px] font-bold text-[#2C2C2E] dark:text-white">Terms of Service</h1>
              <p className="text-[#B0B3B8] dark:text-gray-400">Last updated: February 16, 2026</p>
            </div>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-[15px]">
            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">1. Acceptance of Terms</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                By accessing or using AgasthyaX ("the App"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use the App.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">2. Description of Service</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                AgasthyaX is an AI-powered dermatology application that provides:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>Automated skin condition analysis using artificial intelligence</li>
                <li>Educational information about skin conditions</li>
                <li>Progress tracking for skin health monitoring</li>
                <li>Optional dermatologist verification services</li>
              </ul>
            </section>

            <section className="p-4 rounded-xl bg-[#E8735A]/10 border border-[#E8735A]/30">
              <h2 className="text-[22px] font-semibold text-[#E8735A] mb-3">3. Medical Disclaimer - CRITICAL</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                <strong>AgasthyaX IS NOT A SUBSTITUTE FOR PROFESSIONAL MEDICAL ADVICE, DIAGNOSIS, OR TREATMENT.</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>The AI analysis provided is for informational and educational purposes only</li>
                <li>Results should not be used as the sole basis for medical decisions</li>
                <li>Always seek the advice of a qualified healthcare professional for any questions about a medical condition</li>
                <li>Never disregard professional medical advice or delay seeking it because of information from AgasthyaX</li>
                <li>If you think you have a medical emergency, call your doctor or emergency services immediately</li>
                <li>AgasthyaX is not a diagnostic tool and cannot detect all skin conditions or cancers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">4. User Responsibilities</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                By using AgasthyaX, you agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>Provide accurate and complete information</li>
                <li>Maintain the confidentiality of your account credentials</li>
                <li>Use the App only for lawful purposes</li>
                <li>Not attempt to circumvent security features or access unauthorized areas</li>
                <li>Not use the App in any way that could harm, disable, or impair the service</li>
                <li>Understand that AI analysis has limitations and may not be accurate in all cases</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">5. Age Requirements</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                You must be at least 13 years old to use AgasthyaX. Users under 18 should use the App under parental supervision. Parents or guardians are responsible for monitoring their children's use of the App.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">6. Account Security</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                You are responsible for maintaining the security of your account. Notify us immediately of any unauthorized access or security breaches. We are not liable for any loss or damage arising from your failure to protect your account credentials.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">7. Intellectual Property</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                All content, features, and functionality of AgasthyaX are owned by us and protected by copyright, trademark, and other intellectual property laws. You may not:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>Copy, modify, or create derivative works of the App</li>
                <li>Reverse engineer or attempt to extract source code</li>
                <li>Remove or alter any copyright or proprietary notices</li>
                <li>Use our trademarks without written permission</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">8. User Content</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                You retain ownership of photos and information you upload. By uploading content, you grant us a limited license to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>Store and process your images for analysis</li>
                <li>Use anonymized data to improve our AI models (if you consent)</li>
                <li>Share information with dermatologists when you request verification</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">9. Limitation of Liability</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed mb-3">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#2C2C2E] dark:text-gray-300">
                <li>AgasthyaX is provided "as is" without warranties of any kind</li>
                <li>We do not guarantee accuracy, completeness, or reliability of AI analysis</li>
                <li>We are not liable for any direct, indirect, incidental, or consequential damages</li>
                <li>We are not responsible for medical outcomes based on App usage</li>
                <li>Our total liability shall not exceed the amount you paid for the service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">10. Indemnification</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                You agree to indemnify and hold harmless AgasthyaX and its affiliates from any claims, damages, or expenses arising from your use of the App, violation of these Terms, or infringement of any third-party rights.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">11. Termination</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                We reserve the right to suspend or terminate your access to AgasthyaX at any time, with or without notice, for violation of these Terms or any other reason. You may delete your account at any time through the Settings page.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">12. Governing Law</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                These Terms are governed by the laws of the State of California, United States, without regard to conflict of law principles. Any disputes shall be resolved in the courts located in San Francisco County, California.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">13. Changes to Terms</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                We may modify these Terms at any time. Material changes will be communicated through the App or via email. Continued use after changes constitutes acceptance of the modified Terms.
              </p>
            </section>

            <section>
              <h2 className="text-[22px] font-semibold text-[#2C2C2E] dark:text-white mb-3">14. Contact Information</h2>
              <p className="text-[#2C2C2E] dark:text-gray-300 leading-relaxed">
                For questions about these Terms, contact us at:
              </p>
              <div className="mt-4 p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#1A1A1A]">
                <p className="text-[#2C2C2E] dark:text-gray-300"><strong>Email:</strong> legal@agasthyax.com</p>
                <p className="text-[#2C2C2E] dark:text-gray-300"><strong>Address:</strong> AgasthyaX, Inc., 123 Health Tech Way, San Francisco, CA 94105</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}