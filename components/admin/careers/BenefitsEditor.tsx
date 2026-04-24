'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  useGetAllContentQuery,
  useCreateContentMutation,
  useUpdateContentMutation,
  useDeleteContentMutation,
} from '@/lib/redux/services/contentApi';
import { Loader2, Plus, Pencil, Trash2, Heart, TrendingUp, DollarSign, Clock, Users, Award } from 'lucide-react';

const iconOptions = [
  { value: 'Heart', label: 'Heart', icon: Heart },
  { value: 'TrendingUp', label: 'Trending Up', icon: TrendingUp },
  { value: 'DollarSign', label: 'Dollar Sign', icon: DollarSign },
  { value: 'Clock', label: 'Clock', icon: Clock },
  { value: 'Users', label: 'Users', icon: Users },
  { value: 'Award', label: 'Award', icon: Award },
];

export default function BenefitsEditor() {
  const { data: pageData, isLoading } = useGetAllContentQuery({ pageName: 'careers' });
  const [createContent] = useCreateContentMutation();
  const [updateContent] = useUpdateContentMutation();
  const [deleteContent] = useDeleteContentMutation();

  const [benefits, setBenefits] = useState<any[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBenefit, setEditingBenefit] = useState<any>(null);
  const [formData, setFormData] = useState({
    icon: 'Heart',
    title: '',
    description: '',
  });

  useEffect(() => {
    if (pageData?.data?.data) {
      const benefitsData = pageData.data.data.filter((item: any) => item.sectionName === 'benefits');
      setBenefits(benefitsData);
    }
  }, [pageData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = {
        pageName: 'careers',
        sectionName: 'benefits',
        content: formData,
        isActive: true,
      };

      if (editingBenefit) {
        await updateContent({ id: editingBenefit._id, data: payload }).unwrap();
      } else {
        await createContent(payload as any).unwrap();
      }

      setIsDialogOpen(false);
      resetForm();
    } catch (error: any) {
      console.error('Failed to save benefit:', error);
      alert(error?.data?.message || 'Failed to save. Please try again.');
    }
  };

  const handleEdit = (benefit: any) => {
    setEditingBenefit(benefit);
    setFormData({
      icon: benefit.content.icon || 'Heart',
      title: benefit.content.title || '',
      description: benefit.content.description || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this benefit?')) {
      try {
        await deleteContent(id).unwrap();
      } catch (error: any) {
        console.error('Failed to delete benefit:', error);
        alert('Failed to delete. Please try again.');
      }
    }
  };

  const resetForm = () => {
    setFormData({ icon: 'Heart', title: '', description: '' });
    setEditingBenefit(null);
  };

  const getIconComponent = (iconName: string) => {
    const iconOption = iconOptions.find((opt) => opt.value === iconName);
    return iconOption ? iconOption.icon : Heart;
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-8 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Why Work With Us?</CardTitle>
            <CardDescription>Manage the benefits and perks displayed on the careers page</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Benefit
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingBenefit ? 'Edit Benefit' : 'Add New Benefit'}</DialogTitle>
                <DialogDescription>
                  Add or edit a benefit that will be displayed on the careers page.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="benefit-icon">Icon</Label>
                  <Select
                    value={formData.icon}
                    onValueChange={(value) => setFormData({ ...formData, icon: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select an icon" />
                    </SelectTrigger>
                    <SelectContent>
                      {iconOptions.map((option) => {
                        const IconComponent = option.icon;
                        return (
                          <SelectItem key={option.value} value={option.value}>
                            <div className="flex items-center gap-2">
                              <IconComponent className="h-4 w-4" />
                              {option.label}
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="benefit-title">Title</Label>
                  <Input
                    id="benefit-title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Health & Wellness"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="benefit-description">Description</Label>
                  <Textarea
                    id="benefit-description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe this benefit..."
                    rows={3}
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  {editingBenefit ? 'Update Benefit' : 'Add Benefit'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {benefits.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No benefits added yet. Click "Add Benefit" to create one.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit) => {
              const IconComponent = getIconComponent(benefit.content.icon);
              return (
                <Card key={benefit._id} className="relative">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{benefit.content.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{benefit.content.description}</p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(benefit)}
                      >
                        <Pencil className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(benefit._id)}
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
