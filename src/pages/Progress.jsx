import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  TrendingUp, 
  Plus, 
  Calendar, 
  Image as ImageIcon,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  Minus,
  Loader2
} from 'lucide-react';
import { format } from 'date-fns';
import ImageUploader from '@/components/ui/ImageUploader';

export default function Progress() {
  const [isAddingEntry, setIsAddingEntry] = useState(false);
  const [selectedCondition, setSelectedCondition] = useState(null);
  const [newEntry, setNewEntry] = useState({
    condition_name: '',
    image_url: '',
    notes: '',
    severity_rating: 5,
    symptoms_present: [],
    treatments_applied: []
  });

  const queryClient = useQueryClient();

  const { data: analyses = [], isLoading: loadingAnalyses } = useQuery({
    queryKey: ['skin-analyses'],
    queryFn: () => base44.entities.SkinAnalysis.list('-created_date')
  });

  const { data: progressEntries = [], isLoading: loadingProgress } = useQuery({
    queryKey: ['progress-entries'],
    queryFn: () => base44.entities.ProgressEntry.list('-created_date')
  });

  const createEntryMutation = useMutation({
    mutationFn: (data) => base44.entities.ProgressEntry.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['progress-entries']);
      setIsAddingEntry(false);
      setNewEntry({
        condition_name: '',
        image_url: '',
        notes: '',
        severity_rating: 5,
        symptoms_present: [],
        treatments_applied: []
      });
    }
  });

  // Group progress entries by condition
  const conditionGroups = progressEntries.reduce((acc, entry) => {
    const name = entry.condition_name;
    if (!acc[name]) acc[name] = [];
    acc[name].push(entry);
    return acc;
  }, {});

  // Get unique conditions from both analyses and progress entries
  const allConditions = [...new Set([
    ...analyses.flatMap(a => a.top_conditions?.map(c => c.name) || []),
    ...Object.keys(conditionGroups)
  ])];

  const getTrendIcon = (entries) => {
    if (entries.length < 2) return <Minus className="w-4 h-4 text-slate-400" />;
    const latest = entries[0].severity_rating;
    const previous = entries[1].severity_rating;
    if (latest < previous) return <ArrowDown className="w-4 h-4 text-emerald-500" />;
    if (latest > previous) return <ArrowUp className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-slate-400" />;
  };

  const handleAddEntry = () => {
    if (!newEntry.condition_name || !newEntry.image_url) return;
    createEntryMutation.mutate(newEntry);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-[#171719] dark:to-[#1F1F21] transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 shadow-lg shadow-violet-200 mb-4">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-[#F5F5F5] mb-2">Progress Tracker</h1>
          <p className="text-slate-600 dark:text-[#A1A1AA]">
            Monitor your skin conditions over time
          </p>
        </motion.div>

        {/* Add Entry Button */}
        <div className="flex justify-end mb-6">
          <Dialog open={isAddingEntry} onOpenChange={setIsAddingEntry}>
            <DialogTrigger asChild>
              <Button className="bg-violet-600 hover:bg-violet-700 rounded-full">
                <Plus className="w-4 h-4 mr-2" />
                Log Progress
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Log Progress Entry</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Condition Name
                  </label>
                  <Input
                    placeholder="Enter condition name"
                    value={newEntry.condition_name}
                    onChange={(e) => setNewEntry({ ...newEntry, condition_name: e.target.value })}
                    list="conditions-list"
                  />
                  <datalist id="conditions-list">
                    {allConditions.map(c => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Photo
                  </label>
                  <ImageUploader 
                    onImageUploaded={(url) => setNewEntry({ ...newEntry, image_url: url })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Severity Rating: {newEntry.severity_rating}/10
                  </label>
                  <Slider
                    value={[newEntry.severity_rating]}
                    onValueChange={([value]) => setNewEntry({ ...newEntry, severity_rating: value })}
                    max={10}
                    min={1}
                    step={1}
                    className="my-4"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Mild</span>
                    <span>Moderate</span>
                    <span>Severe</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Notes
                  </label>
                  <Textarea
                    placeholder="Any observations or changes..."
                    value={newEntry.notes}
                    onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
                  />
                </div>

                <Button 
                  onClick={handleAddEntry} 
                  disabled={!newEntry.condition_name || !newEntry.image_url || createEntryMutation.isPending}
                  className="w-full bg-violet-600 hover:bg-violet-700"
                >
                  {createEntryMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : null}
                  Save Entry
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Loading State */}
        {(loadingAnalyses || loadingProgress) && (
          <div className="text-center py-20">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-violet-500" />
            <p className="mt-4 text-slate-600">Loading your progress...</p>
          </div>
        )}

        {/* Empty State */}
        {!loadingAnalyses && !loadingProgress && Object.keys(conditionGroups).length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-white rounded-2xl border border-slate-100"
          >
            <div className="w-20 h-20 rounded-full bg-violet-100 flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-10 h-10 text-violet-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">No Progress Entries Yet</h3>
            <p className="text-slate-600 mb-6 max-w-sm mx-auto">
              Start tracking your skin conditions by logging your first progress photo.
            </p>
            <Button 
              onClick={() => setIsAddingEntry(true)}
              className="bg-violet-600 hover:bg-violet-700 rounded-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Log First Entry
            </Button>
          </motion.div>
        )}

        {/* Condition Groups */}
        <div className="space-y-6">
          <AnimatePresence>
            {Object.entries(conditionGroups).map(([conditionName, entries], index) => (
              <motion.div
                key={conditionName}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
              >
                {/* Condition Header */}
                <div 
                  className="p-5 border-b border-slate-100 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => setSelectedCondition(selectedCondition === conditionName ? null : conditionName)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-violet-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800">{conditionName}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm text-slate-500">
                          {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
                        </span>
                        <div className="flex items-center gap-1 text-sm">
                          {getTrendIcon(entries)}
                          <span className="text-slate-600">
                            Current: {entries[0]?.severity_rating}/10
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${selectedCondition === conditionName ? 'rotate-90' : ''}`} />
                </div>

                {/* Entries Timeline */}
                <AnimatePresence>
                  {selectedCondition === conditionName && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 space-y-4">
                        {entries.map((entry, i) => (
                          <div key={entry.id} className="flex gap-4">
                            {/* Timeline Line */}
                            <div className="flex flex-col items-center">
                              <div className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-violet-500' : 'bg-slate-300'}`} />
                              {i < entries.length - 1 && (
                                <div className="w-0.5 h-full bg-slate-200 mt-1" />
                              )}
                            </div>

                            {/* Entry Content */}
                            <div className="flex-1 pb-4">
                              <div className="flex items-start gap-4">
                                <img 
                                  src={entry.image_url} 
                                  alt="Progress" 
                                  className="w-20 h-20 rounded-xl object-cover"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <Calendar className="w-4 h-4 text-slate-400" />
                                    <span className="text-sm text-slate-600">
                                      {format(new Date(entry.created_date), 'MMM d, yyyy')}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <Badge variant="outline" className={`
                                      ${entry.severity_rating <= 3 ? 'border-emerald-300 text-emerald-700 bg-emerald-50' : ''}
                                      ${entry.severity_rating > 3 && entry.severity_rating <= 6 ? 'border-amber-300 text-amber-700 bg-amber-50' : ''}
                                      ${entry.severity_rating > 6 ? 'border-red-300 text-red-700 bg-red-50' : ''}
                                    `}>
                                      Severity: {entry.severity_rating}/10
                                    </Badge>
                                  </div>
                                  {entry.notes && (
                                    <p className="text-sm text-slate-600">{entry.notes}</p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Recent Analyses */}
        {analyses.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Recent Analyses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analyses.slice(0, 4).map((analysis) => (
                <div 
                  key={analysis.id}
                  className="bg-white rounded-xl border border-slate-100 p-4 flex gap-4"
                >
                  <img 
                    src={analysis.image_url} 
                    alt="Analysis" 
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 truncate">
                      {analysis.top_conditions?.[0]?.name || 'Analysis'}
                    </p>
                    <p className="text-sm text-slate-500">
                      {format(new Date(analysis.created_date), 'MMM d, yyyy')}
                    </p>
                    <Button
                      variant="link"
                      size="sm"
                      className="p-0 h-auto text-violet-600"
                      onClick={() => {
                        setNewEntry({
                          ...newEntry,
                          condition_name: analysis.top_conditions?.[0]?.name || '',
                          analysis_id: analysis.id
                        });
                        setIsAddingEntry(true);
                      }}
                    >
                      Track this condition
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}