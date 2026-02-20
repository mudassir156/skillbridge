// src/app/dashboard/profile/page.tsx
"use client";

import { Card } from "@/src/components/ui/Card";
import { Input } from "@/src/components/ui/Input";
import { Textarea } from "@/src/components/ui/Textarea";
import { Button } from "@/src/components/ui/Button";
import { useAuth } from "@/src/hooks/useAuth";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    bio: user?.bio || "",
    hourlyRate: user?.hourlyRate || "",
    skills: user?.skills?.join(", ") || "",
    experience: user?.experience || "",
    portfolio: user?.portfolio || "",
  });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    // API call would go here
    setTimeout(() => {
      setSaving(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900">Profile Settings</h2>
        <p className="text-gray-600 mt-2">Manage your account and profile information.</p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Basic Information</h3>
          
          {success && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg mb-4 text-sm"
            >
              Profile updated successfully!
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
            />
            <Input
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <Textarea
            label="Bio"
            name="bio"
            placeholder="Tell us about yourself..."
            value={formData.bio}
            onChange={handleChange}
            className="h-24"
          />
        </Card>

        {user?.role === "FREELANCER" && (
          <Card className="mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Professional Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input
                label="Hourly Rate"
                type="number"
                name="hourlyRate"
                placeholder="50"
                value={formData.hourlyRate}
                onChange={handleChange}
              />
              <Input
                label="Years of Experience"
                name="experience"
                placeholder="5"
                value={formData.experience}
                onChange={handleChange}
              />
            </div>

            <Input
              label="Portfolio URL"
              type="url"
              name="portfolio"
              placeholder="https://example.com"
              value={formData.portfolio}
              onChange={handleChange}
              className="mb-4"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
              <input
                type="text"
                name="skills"
                placeholder="React, Node.js, UI Design (comma-separated)"
                value={formData.skills}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
              <p className="text-xs text-gray-500 mt-1">Separate multiple skills with commas</p>
            </div>
          </Card>
        )}

        <Button type="submit" variant="primary" size="lg" loading={saving}>
          Save Changes
        </Button>
      </motion.form>
    </div>
  );
}
