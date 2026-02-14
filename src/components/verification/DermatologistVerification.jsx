import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Clock, Shield, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { useMutation } from '@tanstack/react-query';

export default function DermatologistVerification({ analysisId, onRequestSubmitted }) {
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = useMutation({
    mutationFn: async () => {
      return await base44.entities.VerificationRequest.create({
        analysis_id: analysisId,
        status: 'pending',
        submitted_date: new Date().toISOString()
      });
    },
    onSuccess: () => {
      setSubmitted(true);
      onRequestSubmitted?.();
    }
  });

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-emerald-800">Request Submitted</h3>
            <p className="text-sm text-emerald-600">A dermatologist will review within 24-48 hours</p>
          </div>
        </div>
        <p className="text-sm text-emerald-700">
          You'll receive a notification when the review is complete. The dermatologist may confirm, 
          modify, or provide additional insights about your analysis.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shrink-0">
          <UserCheck className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-800 mb-1">
            Verify with a Dermatologist
          </h3>
          <p className="text-sm text-slate-600 mb-4">
            Get human expert review of your AI analysis by a board-certified teledermatologist.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Clock className="w-4 h-4 text-indigo-500" />
              <span>24-48 hour response</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Shield className="w-4 h-4 text-indigo-500" />
              <span>Board-certified</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <UserCheck className="w-4 h-4 text-indigo-500" />
              <span>Personalized notes</span>
            </div>
          </div>

          <Button
            onClick={() => submitMutation.mutate()}
            disabled={submitMutation.isPending}
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            {submitMutation.isPending ? (
              'Submitting...'
            ) : (
              <>
                Request Expert Review
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>

          <p className="text-xs text-slate-500 mt-3">
            Premium feature • Your data is handled in compliance with HIPAA guidelines
          </p>
        </div>
      </div>
    </motion.div>
  );
}