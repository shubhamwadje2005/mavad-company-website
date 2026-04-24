'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  useGetPageContentQuery,
  useUpdateContentMutation,
  useCreateContentMutation,
} from '@/lib/redux/services/contentApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CheckIcon, PlusIcon } from '@heroicons/react/24/outline';

export default function HomeEditorPage() {
  const { data, isLoading, refetch } = useGetPageContentQuery({ pageName: 'home' });
  const [updateContent] = useUpdateContentMutation();
  const [createContent] = useCreateContentMutation();
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const pageContent = data?.data?.content || [];

  const [heroData, setHeroData] = useState({
    badge: '',
    heading: '',
    description: '',
    primaryButtonText: '',
    primaryButtonLink: '',
    secondaryButtonText: '',
    secondaryButtonLink: '',
    tertiaryButtonText: '',
    tertiaryButtonLink: '',
    heroImage: '',
  });

  const [servicesData, setServicesData] = useState({
    badge: '',
    title: '',
    description: '',
  });

  const [featuresData, setFeaturesData] = useState({
    badge: '',
    title: '',
    description: '',
  });

  const [ctaData, setCtaData] = useState({
    badge: '',
    title: '',
    description: '',
    primaryButtonText: '',
    primaryButtonLink: '',
    secondaryButtonText: '',
    secondaryButtonLink: '',
  });

  const [newSectionData, setNewSectionData] = useState({
    sectionName: '',
    title: '',
    description: '',
    order: 5,
  });

  const handleAddNewSection = async () => {
    if (!newSectionData.sectionName || !newSectionData.title) {
      alert('Please provide both section name and title');
      return;
    }

    setSaving(true);
    try {
      await createContent({
        pageName: 'home',
        sectionName: newSectionData.sectionName,
        contentType: 'json',
        content: {
          title: newSectionData.title,
          description: newSectionData.description,
        },
        isActive: true,
        order: newSectionData.order,
      }).unwrap();

      await refetch();
      setShowAddForm(false);
      setNewSectionData({ sectionName: '', title: '', description: '', order: 5 });
      setSuccessMessage('New section added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Failed to add section:', error);
      alert('Failed to add new section. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (pageContent.length > 0) {
      const hero = pageContent.find((c: any) => c.sectionName === 'hero');
      const services = pageContent.find((c: any) => c.sectionName === 'services');
      const features = pageContent.find((c: any) => c.sectionName === 'features');
      const cta = pageContent.find((c: any) => c.sectionName === 'cta');

      if (hero) {
        setHeroData({
          badge: hero.content.badge || '',
          heading: hero.content.heading || '',
          description: hero.content.description || '',
          primaryButtonText: hero.content.primaryButton?.text || '',
          primaryButtonLink: hero.content.primaryButton?.link || '',
          secondaryButtonText: hero.content.secondaryButton?.text || '',
          secondaryButtonLink: hero.content.secondaryButton?.link || '',
          tertiaryButtonText: hero.content.tertiaryButton?.text || '',
          tertiaryButtonLink: hero.content.tertiaryButton?.link || '',
          heroImage: hero.content.heroImage || '',
        });
      }

      if (services) {
        setServicesData({
          badge: services.content.badge || '',
          title: services.content.title || '',
          description: services.content.description || '',
        });
      }

      if (features) {
        setFeaturesData({
          badge: features.content.badge || '',
          title: features.content.title || '',
          description: features.content.description || '',
        });
      }

      if (cta) {
        setCtaData({
          badge: cta.content.badge || '',
          title: cta.content.title || '',
          description: cta.content.description || '',
          primaryButtonText: cta.content.primaryButton?.text || '',
          primaryButtonLink: cta.content.primaryButton?.link || '',
          secondaryButtonText: cta.content.secondaryButton?.text || '',
          secondaryButtonLink: cta.content.secondaryButton?.link || '',
        });
      }
    }
  }, [pageContent]);

  const handleSave = async () => {
    setSaving(true);
    setSuccessMessage('');

    try {
      const updates = [
        {
          section: 'hero',
          content: {
            badge: heroData.badge,
            heading: heroData.heading,
            description: heroData.description,
            primaryButton: {
              text: heroData.primaryButtonText,
              link: heroData.primaryButtonLink,
            },
            secondaryButton: {
              text: heroData.secondaryButtonText,
              link: heroData.secondaryButtonLink,
            },
            tertiaryButton: {
              text: heroData.tertiaryButtonText,
              link: heroData.tertiaryButtonLink,
            },
            heroImage: heroData.heroImage,
          },
        },
        {
          section: 'services',
          content: {
            badge: servicesData.badge,
            title: servicesData.title,
            description: servicesData.description,
          },
        },
        {
          section: 'features',
          content: {
            badge: featuresData.badge,
            title: featuresData.title,
            description: featuresData.description,
          },
        },
        {
          section: 'cta',
          content: {
            badge: ctaData.badge,
            title: ctaData.title,
            description: ctaData.description,
            primaryButton: {
              text: ctaData.primaryButtonText,
              link: ctaData.primaryButtonLink,
            },
            secondaryButton: {
              text: ctaData.secondaryButtonText,
              link: ctaData.secondaryButtonLink,
            },
          },
        },
      ];

      for (const update of updates) {
        const section = pageContent.find((c: any) => c.sectionName === update.section);
        if (section) {
          await updateContent({
            id: section._id,
            data: { content: update.content },
          }).unwrap();
        }
      }

      await refetch();
      setSuccessMessage('Home page updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Failed to save:', error);
      alert('Failed to save changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Home Page Editor</h1>
              <p className="text-muted-foreground mt-1">
                Edit your home page content without writing any code
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowAddForm(!showAddForm)}
                variant="outline"
                size="lg"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                Add New Section
              </Button>
              <Button onClick={handleSave} disabled={saving || isLoading} size="lg">
                {saving ? 'Saving...' : 'Save All Changes'}
              </Button>
            </div>
          </div>

          {successMessage && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200 px-4 py-3 rounded-lg flex items-center gap-2">
              <CheckIcon className="h-5 w-5" />
              {successMessage}
            </div>
          )}

          {/* Add New Section Form */}
          {showAddForm && (
            <Card className="border-2 border-blue-200 bg-blue-50/50">
              <CardHeader>
                <CardTitle>Add New Section to Home Page</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="new-section-name">Section Name *</Label>
                  <Input
                    id="new-section-name"
                    value={newSectionData.sectionName}
                    onChange={(e) =>
                      setNewSectionData({ ...newSectionData, sectionName: e.target.value })
                    }
                    placeholder="e.g., testimonials, pricing, faq"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Use lowercase, no spaces (use hyphens instead)
                  </p>
                </div>

                <div>
                  <Label htmlFor="new-section-title">Section Title *</Label>
                  <Input
                    id="new-section-title"
                    value={newSectionData.title}
                    onChange={(e) =>
                      setNewSectionData({ ...newSectionData, title: e.target.value })
                    }
                    placeholder="e.g., What Our Clients Say"
                  />
                </div>

                <div>
                  <Label htmlFor="new-section-description">Description</Label>
                  <Textarea
                    id="new-section-description"
                    value={newSectionData.description}
                    onChange={(e) =>
                      setNewSectionData({ ...newSectionData, description: e.target.value })
                    }
                    rows={2}
                    placeholder="Section description..."
                  />
                </div>

                <div>
                  <Label htmlFor="new-section-order">Display Order</Label>
                  <Input
                    id="new-section-order"
                    type="number"
                    value={newSectionData.order}
                    onChange={(e) =>
                      setNewSectionData({ ...newSectionData, order: parseInt(e.target.value) })
                    }
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Lower numbers appear first (hero=1, services=2, features=3, cta=4)
                  </p>
                </div>

                <div className="flex gap-3 pt-3">
                  <Button onClick={handleAddNewSection} disabled={saving}>
                    {saving ? 'Adding...' : 'Add Section'}
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading content...</p>
            </div>
          ) : (
            <>
              {/* Hero Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Hero Section</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="hero-badge">Badge Text</Label>
                    <Input
                      id="hero-badge"
                      value={heroData.badge}
                      onChange={(e) => setHeroData({ ...heroData, badge: e.target.value })}
                      placeholder="e.g., ✨ From Idea to Completion"
                    />
                  </div>

                  <div>
                    <Label htmlFor="hero-heading">Main Heading</Label>
                    <Input
                      id="hero-heading"
                      value={heroData.heading}
                      onChange={(e) => setHeroData({ ...heroData, heading: e.target.value })}
                      placeholder="e.g., Transform Your Vision Into Reality"
                    />
                  </div>

                  <div>
                    <Label htmlFor="hero-description">Description</Label>
                    <Textarea
                      id="hero-description"
                      value={heroData.description}
                      onChange={(e) => setHeroData({ ...heroData, description: e.target.value })}
                      rows={3}
                      placeholder="Main description text..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="hero-btn1-text">Primary Button Text</Label>
                      <Input
                        id="hero-btn1-text"
                        value={heroData.primaryButtonText}
                        onChange={(e) => setHeroData({ ...heroData, primaryButtonText: e.target.value })}
                        placeholder="e.g., Get Started"
                      />
                    </div>
                    <div>
                      <Label htmlFor="hero-btn1-link">Primary Button Link</Label>
                      <Input
                        id="hero-btn1-link"
                        value={heroData.primaryButtonLink}
                        onChange={(e) => setHeroData({ ...heroData, primaryButtonLink: e.target.value })}
                        placeholder="e.g., /contact"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="hero-btn2-text">Secondary Button Text</Label>
                      <Input
                        id="hero-btn2-text"
                        value={heroData.secondaryButtonText}
                        onChange={(e) => setHeroData({ ...heroData, secondaryButtonText: e.target.value })}
                        placeholder="e.g., Our Services"
                      />
                    </div>
                    <div>
                      <Label htmlFor="hero-btn2-link">Secondary Button Link</Label>
                      <Input
                        id="hero-btn2-link"
                        value={heroData.secondaryButtonLink}
                        onChange={(e) => setHeroData({ ...heroData, secondaryButtonLink: e.target.value })}
                        placeholder="e.g., /services"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="hero-btn3-text">Tertiary Button Text</Label>
                      <Input
                        id="hero-btn3-text"
                        value={heroData.tertiaryButtonText}
                        onChange={(e) => setHeroData({ ...heroData, tertiaryButtonText: e.target.value })}
                        placeholder="e.g., Watch Demo"
                      />
                    </div>
                    <div>
                      <Label htmlFor="hero-btn3-link">Tertiary Button Link</Label>
                      <Input
                        id="hero-btn3-link"
                        value={heroData.tertiaryButtonLink}
                        onChange={(e) => setHeroData({ ...heroData, tertiaryButtonLink: e.target.value })}
                        placeholder="e.g., /watch-demo"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="hero-image">Hero Image URL</Label>
                    <Input
                      id="hero-image"
                      value={heroData.heroImage}
                      onChange={(e) => setHeroData({ ...heroData, heroImage: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Services Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Services Section</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="services-badge">Badge Text</Label>
                    <Input
                      id="services-badge"
                      value={servicesData.badge}
                      onChange={(e) => setServicesData({ ...servicesData, badge: e.target.value })}
                      placeholder="e.g., Our Services"
                    />
                  </div>

                  <div>
                    <Label htmlFor="services-title">Section Title</Label>
                    <Input
                      id="services-title"
                      value={servicesData.title}
                      onChange={(e) => setServicesData({ ...servicesData, title: e.target.value })}
                      placeholder="e.g., Comprehensive Solutions for Every Need"
                    />
                  </div>

                  <div>
                    <Label htmlFor="services-description">Description</Label>
                    <Textarea
                      id="services-description"
                      value={servicesData.description}
                      onChange={(e) => setServicesData({ ...servicesData, description: e.target.value })}
                      rows={2}
                      placeholder="Section description..."
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Features Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Features / Why Choose Us Section</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="features-badge">Badge Text</Label>
                    <Input
                      id="features-badge"
                      value={featuresData.badge}
                      onChange={(e) => setFeaturesData({ ...featuresData, badge: e.target.value })}
                      placeholder="e.g., Why Choose MVAD"
                    />
                  </div>

                  <div>
                    <Label htmlFor="features-title">Section Title</Label>
                    <Input
                      id="features-title"
                      value={featuresData.title}
                      onChange={(e) => setFeaturesData({ ...featuresData, title: e.target.value })}
                      placeholder="e.g., Built for Excellence"
                    />
                  </div>

                  <div>
                    <Label htmlFor="features-description">Description</Label>
                    <Textarea
                      id="features-description"
                      value={featuresData.description}
                      onChange={(e) => setFeaturesData({ ...featuresData, description: e.target.value })}
                      rows={2}
                      placeholder="Section description..."
                    />
                  </div>
                </CardContent>
              </Card>

              {/* CTA Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Call-to-Action Section</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="cta-badge">Badge Text</Label>
                    <Input
                      id="cta-badge"
                      value={ctaData.badge}
                      onChange={(e) => setCtaData({ ...ctaData, badge: e.target.value })}
                      placeholder="e.g., Ready to Start?"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cta-title">Section Title</Label>
                    <Input
                      id="cta-title"
                      value={ctaData.title}
                      onChange={(e) => setCtaData({ ...ctaData, title: e.target.value })}
                      placeholder="e.g., Let's Turn Your Ideas Into Reality"
                    />
                  </div>

                  <div>
                    <Label htmlFor="cta-description">Description</Label>
                    <Textarea
                      id="cta-description"
                      value={ctaData.description}
                      onChange={(e) => setCtaData({ ...ctaData, description: e.target.value })}
                      rows={2}
                      placeholder="CTA description..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cta-btn1-text">Primary Button Text</Label>
                      <Input
                        id="cta-btn1-text"
                        value={ctaData.primaryButtonText}
                        onChange={(e) => setCtaData({ ...ctaData, primaryButtonText: e.target.value })}
                        placeholder="e.g., Get Free Consultation"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cta-btn1-link">Primary Button Link</Label>
                      <Input
                        id="cta-btn1-link"
                        value={ctaData.primaryButtonLink}
                        onChange={(e) => setCtaData({ ...ctaData, primaryButtonLink: e.target.value })}
                        placeholder="e.g., /contact"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cta-btn2-text">Secondary Button Text</Label>
                      <Input
                        id="cta-btn2-text"
                        value={ctaData.secondaryButtonText}
                        onChange={(e) => setCtaData({ ...ctaData, secondaryButtonText: e.target.value })}
                        placeholder="e.g., View Our Work"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cta-btn2-link">Secondary Button Link</Label>
                      <Input
                        id="cta-btn2-link"
                        value={ctaData.secondaryButtonLink}
                        onChange={(e) => setCtaData({ ...ctaData, secondaryButtonLink: e.target.value })}
                        placeholder="e.g., /recent-work"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button onClick={handleSave} disabled={saving} size="lg">
                  {saving ? 'Saving...' : 'Save All Changes'}
                </Button>
              </div>
            </>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
