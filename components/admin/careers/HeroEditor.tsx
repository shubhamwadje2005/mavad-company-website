'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  useGetAllContentQuery,
  useCreateContentMutation,
  useUpdateContentMutation,
} from '@/lib/redux/services/contentApi';
import { Loader2 } from 'lucide-react';

export default function HeroEditor() {
  const { data: pageData, isLoading } = useGetAllContentQuery({ pageName: 'careers' });
  const [createContent] = useCreateContentMutation();
  const [updateContent] = useUpdateContentMutation();

  const [formData, setFormData] = useState({
    badge: 'Careers',
    title: 'Join Our Amazing Team',
    description: "Be part of a dynamic team that's transforming businesses and building the future. At MVAD, we believe in empowering our people to do their best work while making a real impact.",
  });

  const [heroContent, setHeroContent] = useState<any>(null);

  useEffect(() => {
    if (pageData?.data?.data) {
      const hero = pageData.data.data.find((item: any) => item.sectionName === 'hero');
      if (hero) {
        setHeroContent(hero);
        setFormData({
          badge: hero.content.badge || 'Careers',
          title: hero.content.title || 'Join Our Amazing Team',
          description: hero.content.description || '',
        });
      }
    }
  }, [pageData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = {
        pageName: 'careers',
        sectionName: 'hero',
        content: formData,
        isActive: true,
      };

      if (heroContent) {
        await updateContent({ id: heroContent._id, data: payload }).unwrap();
      } else {
        await createContent(payload as any).unwrap();
      }

      alert('Hero section updated successfully!');
    } catch (error: any) {
      console.error('Failed to save hero:', error);
      alert(error?.data?.message || 'Failed to save. Please try again.');
    }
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
        <CardTitle>Hero Section</CardTitle>
        <CardDescription>Edit the hero banner at the top of the careers page</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="badge">Badge Text</Label>
            <Input
              id="badge"
              value={formData.badge}
              onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
              placeholder="Careers"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Main Heading</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Join Our Amazing Team"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter description..."
              rows={4}
            />
          </div>

          <Button type="submit" className="w-full">
            Save Hero Section
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
