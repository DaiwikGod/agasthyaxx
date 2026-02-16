import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Share2, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

export default function ShareableReport({ analysis, profile, questionnaireData, imageUrl }) {
  const generateReportHTML = () => {
    const q = questionnaireData || {};
    const symptomsChecked = Object.entries(q.symptoms || {})
      .filter(([_, val]) => val)
      .map(([key, _]) => key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()));
    
    return `
      <html>
        <head>
          <title>AgasthyaX Skin Analysis Report</title>
          <style>
            body { font-family: Arial, sans-serif; max-width: 900px; margin: 0 auto; padding: 30px; line-height: 1.6; color: #2C2C2E; }
            .header { text-align: center; border-bottom: 3px solid #0A7E8C; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { color: #0A7E8C; margin: 0 0 10px 0; }
            .section { margin: 25px 0; padding: 20px; background: #FAF7F2; border-radius: 12px; border-left: 4px solid #0A7E8C; }
            .section h2 { color: #0A7E8C; margin-top: 0; }
            .condition { background: white; padding: 15px; border-radius: 8px; margin: 12px 0; border: 1px solid #E5E7EB; }
            .condition strong { color: #0A7E8C; font-size: 1.1em; }
            .warning { background: #FEF3C7; padding: 20px; border-radius: 12px; border: 2px solid #F59E0B; margin: 30px 0; }
            .warning strong { color: #92400E; font-size: 1.1em; }
            .symptom-badge { display: inline-block; background: #E8735A; color: white; padding: 4px 12px; border-radius: 16px; margin: 4px; font-size: 0.9em; }
            .info-row { margin: 8px 0; }
            .info-row strong { color: #0A7E8C; }
            img { max-width: 400px; border-radius: 12px; margin: 15px 0; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
            ul { margin: 10px 0; padding-left: 25px; }
            li { margin: 6px 0; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>AgasthyaX Skin Analysis Report</h1>
            <p style="font-size: 1.1em; color: #6B7280;">AI-Powered Dermatology Analysis</p>
            <p><strong>Generated:</strong> ${format(new Date(), 'PPP p')}</p>
            ${profile?.display_name ? `<p><strong>Patient:</strong> ${profile.display_name}</p>` : ''}
          </div>

          ${imageUrl ? `
          <div class="section">
            <h2>📷 Analyzed Image</h2>
            <img src="${imageUrl}" alt="Skin analysis photo" />
          </div>
          ` : ''}
          
          <div class="section">
            <h2>📍 Location & Context Summary</h2>
            <div class="info-row"><strong>Body Location:</strong> ${q.body_location || 'Not specified'}</div>
            <div class="info-row"><strong>Duration:</strong> ${q.duration?.replace('_', ' ') || 'Not specified'}</div>
            <div class="info-row"><strong>Onset:</strong> ${q.onset_description || 'Not specified'}</div>
            <div class="info-row"><strong>Severity Level:</strong> ${q.severity_level || analysis.severity_level || 'Not assessed'}</div>
            <div class="info-row"><strong>Changes Over Time:</strong> ${q.changes_over_time?.replace('_', ' ') || 'Not specified'}</div>
            <div class="info-row"><strong>Fitzpatrick Skin Type:</strong> Type ${q.fitzpatrick_type || analysis.fitzpatrick_type || 'Not specified'}</div>
          </div>

          ${symptomsChecked.length > 0 ? `
          <div class="section">
            <h2>🩺 User-Reported Symptoms</h2>
            ${symptomsChecked.map(s => `<span class="symptom-badge">${s}</span>`).join('')}
          </div>
          ` : ''}

          <div class="section">
            <h2>🔬 AI Analysis - Top Conditions</h2>
            ${analysis.top_conditions?.map((c, i) => `
              <div class="condition">
                <strong>#${i + 1}: ${c.name}</strong> <span style="color: #6B7280;">(${c.confidence}% confidence)</span>
                ${c.characteristics?.length > 0 ? `<p style="margin: 8px 0 4px 0; font-weight: 600;">Key characteristics:</p><ul>${c.characteristics.map(ch => `<li>${ch}</li>`).join('')}</ul>` : ''}
                ${c.explanation ? `<p style="margin-top: 8px;"><strong>AI Explanation:</strong> ${c.explanation}</p>` : ''}
              </div>
            `).join('') || '<p>No conditions identified by AI analysis.</p>'}
          </div>

          ${analysis.visible_features ? `
          <div class="section">
            <h2>👁️ Visible Features Detected by AI</h2>
            <ul>
              ${Object.entries(analysis.visible_features).map(([k, v]) => 
                v ? `<li><strong>${k.charAt(0).toUpperCase() + k.slice(1)}:</strong> ${v}</li>` : ''
              ).filter(Boolean).join('')}
            </ul>
          </div>
          ` : ''}

          ${q.current_medications || q.past_skin_conditions?.length > 0 || q.chronic_diseases?.length > 0 ? `
          <div class="section">
            <h2>🏥 Medical History</h2>
            ${q.current_medications ? `<div class="info-row"><strong>Current Medications:</strong> ${q.current_medications}</div>` : ''}
            ${q.past_skin_conditions?.length > 0 ? `<div class="info-row"><strong>Past Skin Conditions:</strong> ${q.past_skin_conditions.join(', ')}</div>` : ''}
            ${q.chronic_diseases?.length > 0 ? `<div class="info-row"><strong>Chronic Diseases:</strong> ${q.chronic_diseases.join(', ')}</div>` : ''}
            ${q.family_history_skin_cancer ? `<div class="info-row"><strong>Family History:</strong> Skin cancer reported</div>` : ''}
            ${q.family_history_skin_disease ? `<div class="info-row"><strong>Family Skin Disease History:</strong> ${q.family_history_skin_disease}</div>` : ''}
          </div>
          ` : ''}

          ${q.new_products || q.new_medications || q.recent_illness || q.sun_exposure || q.plant_contact || q.insect_contact ? `
          <div class="section">
            <h2>⚠️ Recent Triggers & Exposures</h2>
            ${q.new_products ? `<div class="info-row"><strong>New Products:</strong> ${q.new_products}</div>` : ''}
            ${q.new_medications ? `<div class="info-row"><strong>New Medications:</strong> ${q.new_medications}</div>` : ''}
            ${q.recent_illness ? `<div class="info-row"><strong>Recent Illness/Vaccination:</strong> ${q.recent_illness}</div>` : ''}
            ${q.sun_exposure ? `<div class="info-row">☀️ Sun or heat exposure reported</div>` : ''}
            ${q.plant_contact ? `<div class="info-row">🌿 Contact with plants</div>` : ''}
            ${q.animal_contact ? `<div class="info-row">🐾 Contact with animals</div>` : ''}
            ${q.insect_contact ? `<div class="info-row">🦟 Insect bites or stings</div>` : ''}
            ${q.trigger_notes ? `<div class="info-row"><strong>Additional Notes:</strong> ${q.trigger_notes}</div>` : ''}
          </div>
          ` : ''}

          ${analysis.red_flags?.length > 0 ? `
          <div class="warning">
            <h2 style="margin-top: 0; color: #DC2626;">🚨 Red Flags Detected</h2>
            ${analysis.red_flags.map(flag => `
              <p style="margin: 10px 0;"><strong>${flag.type.replace('_', ' ').toUpperCase()}:</strong> ${flag.description}</p>
              ${flag.urgency === 'emergency' ? `<p style="color: #DC2626; font-weight: bold;">⚠️ SEEK EMERGENCY CARE IMMEDIATELY</p>` : ''}
            `).join('')}
          </div>
          ` : ''}

          ${analysis.recommendations?.length > 0 ? `
          <div class="section">
            <h2>💡 Recommendations (Educational Only)</h2>
            <ul>
              ${analysis.recommendations.map(r => `
                <li><strong>${r.type?.replace('_', ' ').toUpperCase()}:</strong> ${r.description}</li>
              `).join('')}
            </ul>
            <p style="margin-top: 15px;"><strong>Symptoms to Monitor:</strong></p>
            <ul>
              ${analysis.symptoms_to_monitor?.map(s => `<li>${s}</li>`).join('') || '<li>Follow general monitoring guidelines</li>'}
            </ul>
          </div>
          ` : ''}

          <div class="warning">
            <strong>⚠️ IMPORTANT MEDICAL DISCLAIMER</strong>
            <p style="margin: 10px 0 0 0;">
              This AI-generated analysis is for <strong>informational and educational purposes only</strong> and does <strong>NOT</strong> constitute medical advice, diagnosis, or treatment. 
              The results are based on image analysis and user-reported information and may not be accurate in all cases.
            </p>
            <p style="margin: 10px 0 0 0;">
              <strong>You MUST consult a licensed healthcare professional</strong> (dermatologist or physician) for proper evaluation, diagnosis, and treatment recommendations. 
              If your symptoms are severe, worsening, spreading rapidly, or you feel very unwell, <strong>seek urgent or emergency medical care immediately</strong>.
            </p>
            <p style="margin: 10px 0 0 0;">
              AgasthyaX and this report cannot detect all skin conditions or cancers. Regular skin checks with a dermatologist are essential for skin health.
            </p>
          </div>

          <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 2px solid #E5E7EB; color: #6B7280;">
            <p><strong>AgasthyaX</strong> - AI-Powered Dermatology for Everyone</p>
            <p style="font-size: 0.9em;">Report generated on ${format(new Date(), 'PPP')} at ${format(new Date(), 'p')}</p>
          </div>
        </body>
      </html>
    `;
  };

  const handleDownload = () => {
    const html = generateReportHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dermai-report-${format(new Date(), 'yyyy-MM-dd')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'DermAI Skin Analysis Report',
          text: `Skin analysis from ${format(new Date(), 'PPP')}`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    }
  };

  const handleEmail = () => {
    const subject = encodeURIComponent('DermAI Skin Analysis Report');
    const body = encodeURIComponent(`
Please find my skin analysis report attached.

Analysis Date: ${format(new Date(analysis.created_date), 'PPP')}
Primary Finding: ${analysis.top_conditions?.[0]?.name || 'See attached'}
Confidence: ${analysis.top_conditions?.[0]?.confidence || 'N/A'}%

This report was generated by DermAI. Please review and advise.
    `);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 border border-slate-200"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800">Share Report</h3>
          <p className="text-sm text-slate-500">Generate a summary for your doctor</p>
        </div>
      </div>

      <div className="flex justify-center">
        <Button
          variant="outline"
          className="flex flex-col items-center gap-2 h-auto py-4 px-8"
          onClick={handleDownload}
        >
          <Download className="w-5 h-5 text-slate-600" />
          <span className="text-xs">Download Report</span>
        </Button>
      </div>
    </motion.div>
  );
}