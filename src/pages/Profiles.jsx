import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Users, 
  Plus, 
  Baby, 
  User, 
  Heart,
  Settings,
  Bell,
  Shield,
  Trash2,
  Edit,
  Check,
  Loader2
} from 'lucide-react';
import FitzpatrickSelector from '@/components/onboarding/FitzpatrickSelector';

const profileTypeConfig = {
  adult: { icon: User, label: 'Adult', color: 'bg-blue-100 text-blue-700' },
  pediatric: { icon: Baby, label: 'Child', color: 'bg-pink-100 text-pink-700' },
  elderly: { icon: Heart, label: 'Elderly', color: 'bg-purple-100 text-purple-700' }
};

export default function Profiles() {
  const [isAddingProfile, setIsAddingProfile] = useState(false);
  const [editingProfile, setEditingProfile] = useState(null);
  const [newProfile, setNewProfile] = useState({
    display_name: '',
    fitzpatrick_type: null,
    profile_type: 'adult',
    medications: [],
    caregiver_notifications: false,
    caregiver_email: ''
  });

  const queryClient = useQueryClient();

  const { data: profiles = [], isLoading } = useQuery({
    queryKey: ['user-profiles'],
    queryFn: () => base44.entities.UserProfile.list('-created_date')
  });

  const createProfileMutation = useMutation({
    mutationFn: (data) => base44.entities.UserProfile.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['user-profiles']);
      setIsAddingProfile(false);
      setNewProfile({
        display_name: '',
        fitzpatrick_type: null,
        profile_type: 'adult',
        medications: [],
        caregiver_notifications: false,
        caregiver_email: ''
      });
    }
  });

  const updateProfileMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.UserProfile.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['user-profiles']);
      setEditingProfile(null);
    }
  });

  const deleteProfileMutation = useMutation({
    mutationFn: (id) => base44.entities.UserProfile.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['user-profiles']);
    }
  });

  const handleCreateProfile = () => {
    if (!newProfile.display_name) return;
    createProfileMutation.mutate(newProfile);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-pink-200 mb-4">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Family Profiles</h1>
          <p className="text-slate-600">
            Manage skin health for yourself and your family members
          </p>
        </motion.div>

        {/* Add Profile Button */}
        <div className="flex justify-end mb-6">
          <Dialog open={isAddingProfile} onOpenChange={setIsAddingProfile}>
            <DialogTrigger asChild>
              <Button className="bg-pink-600 hover:bg-pink-700 rounded-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Profile
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Profile</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 mt-4">
                <div>
                  <Label>Name</Label>
                  <Input
                    placeholder="Enter name"
                    value={newProfile.display_name}
                    onChange={(e) => setNewProfile({ ...newProfile, display_name: e.target.value })}
                  />
                </div>

                <div>
                  <Label>Profile Type</Label>
                  <RadioGroup
                    value={newProfile.profile_type}
                    onValueChange={(value) => setNewProfile({ ...newProfile, profile_type: value })}
                    className="grid grid-cols-3 gap-3 mt-2"
                  >
                    {Object.entries(profileTypeConfig).map(([key, config]) => (
                      <div
                        key={key}
                        className={`
                          flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all
                          ${newProfile.profile_type === key 
                            ? 'border-pink-500 bg-pink-50' 
                            : 'border-slate-200 hover:border-slate-300'}
                        `}
                        onClick={() => setNewProfile({ ...newProfile, profile_type: key })}
                      >
                        <RadioGroupItem value={key} id={key} className="sr-only" />
                        <config.icon className="w-6 h-6 mb-2 text-slate-600" />
                        <span className="text-sm font-medium">{config.label}</span>
                      </div>
                    ))}
                  </RadioGroup>
                  {newProfile.profile_type === 'pediatric' && (
                    <p className="text-xs text-pink-600 mt-2">
                      Pediatric mode prioritizes conditions common in children
                    </p>
                  )}
                  {newProfile.profile_type === 'elderly' && (
                    <p className="text-xs text-purple-600 mt-2">
                      Elderly mode includes larger text and voice guidance
                    </p>
                  )}
                </div>

                <div>
                  <Label>Skin Type</Label>
                  <FitzpatrickSelector
                    value={newProfile.fitzpatrick_type}
                    onChange={(type) => setNewProfile({ ...newProfile, fitzpatrick_type: type })}
                    showDescription={false}
                  />
                </div>

                <div className="p-4 rounded-xl bg-slate-50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-slate-600" />
                      <Label>Caregiver Notifications</Label>
                    </div>
                    <Switch
                      checked={newProfile.caregiver_notifications}
                      onCheckedChange={(checked) => 
                        setNewProfile({ ...newProfile, caregiver_notifications: checked })
                      }
                    />
                  </div>
                  {newProfile.caregiver_notifications && (
                    <Input
                      placeholder="Caregiver email"
                      type="email"
                      value={newProfile.caregiver_email}
                      onChange={(e) => setNewProfile({ ...newProfile, caregiver_email: e.target.value })}
                      className="mt-2"
                    />
                  )}
                  <p className="text-xs text-slate-500 mt-2">
                    Receive alerts when significant changes are detected
                  </p>
                </div>

                <Button 
                  onClick={handleCreateProfile}
                  disabled={!newProfile.display_name || createProfileMutation.isPending}
                  className="w-full bg-pink-600 hover:bg-pink-700"
                >
                  {createProfileMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : null}
                  Create Profile
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-20">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-pink-500" />
          </div>
        )}

        {/* Empty State */}
        {!isLoading && profiles.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-white rounded-2xl border border-slate-100"
          >
            <div className="w-20 h-20 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-pink-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">No Profiles Yet</h3>
            <p className="text-slate-600 mb-6 max-w-sm mx-auto">
              Create profiles for yourself and family members to track skin health separately.
            </p>
            <Button 
              onClick={() => setIsAddingProfile(true)}
              className="bg-pink-600 hover:bg-pink-700 rounded-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create First Profile
            </Button>
          </motion.div>
        )}

        {/* Profiles List */}
        <div className="grid gap-4">
          <AnimatePresence>
            {profiles.map((profile, index) => {
              const config = profileTypeConfig[profile.profile_type] || profileTypeConfig.adult;
              const Icon = config.icon;
              
              return (
                <motion.div
                  key={profile.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl ${config.color} flex items-center justify-center`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-slate-800">
                          {profile.display_name}
                        </h3>
                        <Badge variant="outline" className={config.color}>
                          {config.label}
                        </Badge>
                        {profile.caregiver_notifications && (
                          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                            <Bell className="w-3 h-3 mr-1" />
                            Caregiver Alerts
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        {profile.fitzpatrick_type && (
                          <span>Fitzpatrick Type {profile.fitzpatrick_type}</span>
                        )}
                        {profile.medications?.length > 0 && (
                          <span>{profile.medications.length} medications</span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setEditingProfile(profile)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-red-600 hover:bg-red-50"
                        onClick={() => deleteProfileMutation.mutate(profile.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Features Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 grid md:grid-cols-3 gap-4"
        >
          <div className="p-4 rounded-xl bg-pink-50 border border-pink-100">
            <Baby className="w-6 h-6 text-pink-600 mb-2" />
            <h3 className="font-medium text-slate-800 mb-1">Pediatric Mode</h3>
            <p className="text-sm text-slate-600">
              Prioritizes childhood conditions like diaper rash, hand-foot-mouth, and molluscum
            </p>
          </div>
          <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
            <Heart className="w-6 h-6 text-purple-600 mb-2" />
            <h3 className="font-medium text-slate-800 mb-1">Elderly Care</h3>
            <p className="text-sm text-slate-600">
              Focuses on pressure ulcers, diabetic changes, and medication-related rashes
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
            <Bell className="w-6 h-6 text-amber-600 mb-2" />
            <h3 className="font-medium text-slate-800 mb-1">Caregiver Alerts</h3>
            <p className="text-sm text-slate-600">
              Notify family members when significant skin changes are detected
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}