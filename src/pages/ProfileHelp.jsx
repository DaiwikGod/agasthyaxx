import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { 
  HelpCircle, 
  Mail, 
  User, 
  Lock, 
  RefreshCw, 
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProfileHelp() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#1C1C1E]">
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Back Button */}
        <Link to={createPageUrl('Settings')}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Settings
          </Button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] shadow-lg mb-4">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-[28px] font-bold text-[#2C2C2E] dark:text-white mb-2">
            Profile Help & Troubleshooting
          </h1>
          <p className="text-[#B0B3B8] dark:text-gray-400 text-[15px]">
            Having trouble updating your profile? We're here to help.
          </p>
        </motion.div>

        {/* Quick Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#0A7E8C]/10 dark:bg-[#0A7E8C]/20 rounded-2xl p-5 mb-6"
        >
          <h2 className="text-[#2C2C2E] dark:text-white text-[18px] font-semibold mb-3">
            Quick Overview
          </h2>
          <div className="space-y-2 text-[15px] text-[#2C2C2E] dark:text-white">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#0A7E8C] shrink-0 mt-0.5" />
              <p><strong>Display Name</strong> can be changed anytime</p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#0A7E8C] shrink-0 mt-0.5" />
              <p><strong>Contact Email</strong> can be updated for notifications</p>
            </div>
            <div className="flex items-start gap-2">
              <Lock className="w-5 h-5 text-[#E8735A] shrink-0 mt-0.5" />
              <p><strong>Login Email</strong> is locked for security and cannot be changed</p>
            </div>
          </div>
        </motion.div>

        {/* Why Can't I Change My Login Email? */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#E8735A]/10 flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#E8735A]" />
            </div>
            <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white">
              Why Can't I Change My Login Email?
            </h2>
          </div>
          <div className="space-y-3 text-[15px] text-[#2C2C2E] dark:text-white leading-relaxed">
            <p>
              Your <strong>login email</strong> is tied to your account's security and authentication. 
              This is a platform security feature that keeps your account safe.
            </p>
            <p>
              Think of it like your username on other platforms – once it's set during account 
              creation, it can't be changed because it's the key to accessing your account.
            </p>
            <div className="bg-[#FAF7F2] dark:bg-[#1C1C1E] rounded-xl p-4 mt-4">
              <p className="text-[14px] text-[#B0B3B8] dark:text-gray-400">
                <strong>Need to use a different email?</strong> You can add a separate 
                <strong> Contact Email</strong> in your profile settings for notifications 
                and communications.
              </p>
            </div>
          </div>
        </motion.div>

        {/* What You Can Change */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#0A7E8C]/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#0A7E8C]" />
            </div>
            <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white">
              What You Can Change
            </h2>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <User className="w-5 h-5 text-[#0A7E8C] shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-[15px] text-[#2C2C2E] dark:text-white mb-1">
                  Display Name
                </h3>
                <p className="text-[14px] text-[#B0B3B8] dark:text-gray-400 leading-relaxed">
                  Change your display name anytime. This is how your name appears throughout 
                  the app. Updates save instantly.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="w-5 h-5 text-[#0A7E8C] shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-[15px] text-[#2C2C2E] dark:text-white mb-1">
                  Contact Email (Optional)
                </h3>
                <p className="text-[14px] text-[#B0B3B8] dark:text-gray-400 leading-relaxed">
                  Add a separate email for notifications and communications. This doesn't 
                  affect your login – you'll still sign in with your original email.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Troubleshooting Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#6DBB8A]/10 flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-[#6DBB8A]" />
            </div>
            <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white">
              If Changes Aren't Saving
            </h2>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-[15px] text-[#2C2C2E] dark:text-white mb-2">
                1. Check Your Internet Connection
              </h3>
              <p className="text-[14px] text-[#B0B3B8] dark:text-gray-400 leading-relaxed pl-6">
                Profile updates need an active internet connection. Try refreshing the page 
                after connecting to a stable network.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-[15px] text-[#2C2C2E] dark:text-white mb-2">
                2. Clear Your Browser Cache
              </h3>
              <p className="text-[14px] text-[#B0B3B8] dark:text-gray-400 leading-relaxed pl-6">
                Sometimes old data gets stuck. Try clearing your browser cache or using 
                an incognito/private window.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-[15px] text-[#2C2C2E] dark:text-white mb-2">
                3. Log Out and Log Back In
              </h3>
              <p className="text-[14px] text-[#B0B3B8] dark:text-gray-400 leading-relaxed pl-6">
                This refreshes your session and can fix many issues. Make sure to note any 
                changes you want to make before logging out.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-[15px] text-[#2C2C2E] dark:text-white mb-2">
                4. Try a Different Browser or Device
              </h3>
              <p className="text-[14px] text-[#B0B3B8] dark:text-gray-400 leading-relaxed pl-6">
                If the problem persists, try accessing your profile from a different browser 
                or device to rule out local issues.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Common Error Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#E8735A]/10 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-[#E8735A]" />
            </div>
            <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white">
              Understanding Error Messages
            </h2>
          </div>
          <div className="space-y-3 text-[14px]">
            <div className="bg-[#FAF7F2] dark:bg-[#1C1C1E] rounded-xl p-4">
              <p className="font-semibold text-[#2C2C2E] dark:text-white mb-1">
                "Login email cannot be changed"
              </p>
              <p className="text-[#B0B3B8] dark:text-gray-400">
                This is expected behavior for security. Use the Contact Email field instead 
                if you need to update your email for notifications.
              </p>
            </div>
            <div className="bg-[#FAF7F2] dark:bg-[#1C1C1E] rounded-xl p-4">
              <p className="font-semibold text-[#2C2C2E] dark:text-white mb-1">
                "Failed to update profile"
              </p>
              <p className="text-[#B0B3B8] dark:text-gray-400">
                Usually means a connection issue or the data format isn't valid. Check your 
                internet and try again.
              </p>
            </div>
            <div className="bg-[#FAF7F2] dark:bg-[#1C1C1E] rounded-xl p-4">
              <p className="font-semibold text-[#2C2C2E] dark:text-white mb-1">
                No error, but changes don't appear
              </p>
              <p className="text-[#B0B3B8] dark:text-gray-400">
                Try refreshing the page or logging out and back in. The update may have 
                saved but your display didn't refresh.
              </p>
            </div>
          </div>
        </motion.div>

        {/* When to Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-[18px] font-semibold text-white">
              Still Need Help?
            </h2>
          </div>
          <p className="text-white/90 text-[15px] leading-relaxed mb-4">
            If you've tried all the steps above and still can't update your profile, 
            please contact our support team. We're here to help!
          </p>
          <div className="space-y-2 text-[14px] text-white/80 mb-4">
            <p><strong>When to reach out:</strong></p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Changes aren't saving after 24 hours</li>
              <li>You need to change your login email permanently</li>
              <li>You're getting repeated error messages</li>
              <li>You need to create a new account with a different email</li>
            </ul>
          </div>
          <a href="mailto:support@agasthyax.com?subject=Profile%20Update%20Issue">
            <Button className="w-full bg-white text-[#0A7E8C] hover:bg-white/90">
              <Mail className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
          </a>
        </motion.div>

        {/* Back to Settings */}
        <div className="text-center">
          <Link to={createPageUrl('Settings')}>
            <Button variant="outline" className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Settings
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}