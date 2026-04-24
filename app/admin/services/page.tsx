'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  useGetAllServicesQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  type ServiceFormData,
  type Service,
} from '@/lib/redux/services/serviceApi';
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  WrenchScrewdriverIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const initialFormData: ServiceFormData = {
  title: '',
  slug: '',
  description: '',
  shortDescription: '',
  icon: '',
  image: '',
  colorClass: '',
  heroSection: {
    title: '',
    subtitle: '',
    description: '',
    heroImage: '',
    ctaText: '',
    ctaLink: '',
  },
  features: [],
  servicesSubsections: [],
  technologies: [],
  processSteps: [],
  whyChooseUs: [],
  benefits: [],
  content: '',
  gallery: [],
  faqs: [],
  ctaSection: {
    title: '',
    description: '',
    primaryButtonText: '',
    primaryButtonLink: '',
    secondaryButtonText: '',
    secondaryButtonLink: '',
  },
  seoTitle: '',
  seoDescription: '',
  seoKeywords: [],
  isActive: true,
  order: 0,
};

export default function ServicesPage() {
  const { data, isLoading, refetch } = useGetAllServicesQuery({});
  const [createService, { isLoading: isCreating }] = useCreateServiceMutation();
  const [updateService, { isLoading: isUpdating }] = useUpdateServiceMutation();
  const [deleteService] = useDeleteServiceMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState<ServiceFormData>(initialFormData);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState<string | null>(null);

  // Temp input states for arrays
  const [featureInput, setFeatureInput] = useState('');
  const [benefitInput, setBenefitInput] = useState('');
  const [technologyInput, setTechnologyInput] = useState('');
  const [galleryInput, setGalleryInput] = useState('');
  const [keywordInput, setKeywordInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingService) {
        await updateService({ id: editingService._id, data: formData }).unwrap();
      } else {
        await createService(formData).unwrap();
      }
      refetch();
      setIsModalOpen(false);
      resetForm();
    } catch (error: any) {
      console.error('Failed to save service:', error);
      alert(error?.data?.message || 'Failed to save service. Please try again.');
    }
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      slug: service.slug,
      description: service.description,
      shortDescription: service.shortDescription || '',
      icon: service.icon || '',
      image: service.image || '',
      colorClass: service.colorClass || '',
      heroSection: service.heroSection || initialFormData.heroSection,
      features: service.features || [],
      servicesSubsections: service.servicesSubsections || [],
      technologies: service.technologies || [],
      processSteps: service.processSteps || [],
      whyChooseUs: service.whyChooseUs || [],
      benefits: service.benefits || [],
      content: service.content || '',
      gallery: service.gallery || [],
      faqs: service.faqs || [],
      ctaSection: service.ctaSection || initialFormData.ctaSection,
      seoTitle: service.seoTitle || '',
      seoDescription: service.seoDescription || '',
      seoKeywords: service.seoKeywords || [],
      isActive: service.isActive,
      order: service.order,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async () => {
    if (!serviceToDelete) return;
    try {
      await deleteService(serviceToDelete).unwrap();
      refetch();
      setDeleteDialogOpen(false);
      setServiceToDelete(null);
    } catch (error) {
      console.error('Failed to delete service:', error);
      alert('Failed to delete service. Please try again.');
    }
  };

  const confirmDelete = (id: string) => {
    setServiceToDelete(id);
    setDeleteDialogOpen(true);
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setEditingService(null);
    setFeatureInput('');
    setBenefitInput('');
    setTechnologyInput('');
    setGalleryInput('');
    setKeywordInput('');
  };

  // Array helpers
  const addFeature = () => {
    if (featureInput.trim()) {
      setFormData({ ...formData, features: [...(formData.features || []), featureInput.trim()] });
      setFeatureInput('');
    }
  };

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features?.filter((_, i) => i !== index),
    });
  };

  const addBenefit = () => {
    if (benefitInput.trim()) {
      setFormData({ ...formData, benefits: [...(formData.benefits || []), benefitInput.trim()] });
      setBenefitInput('');
    }
  };

  const removeBenefit = (index: number) => {
    setFormData({
      ...formData,
      benefits: formData.benefits?.filter((_, i) => i !== index),
    });
  };

  const addTechnology = () => {
    if (technologyInput.trim()) {
      setFormData({
        ...formData,
        technologies: [...(formData.technologies || []), technologyInput.trim()],
      });
      setTechnologyInput('');
    }
  };

  const removeTechnology = (index: number) => {
    setFormData({
      ...formData,
      technologies: formData.technologies?.filter((_, i) => i !== index),
    });
  };

  const addGalleryImage = () => {
    if (galleryInput.trim()) {
      setFormData({ ...formData, gallery: [...(formData.gallery || []), galleryInput.trim()] });
      setGalleryInput('');
    }
  };

  const removeGalleryImage = (index: number) => {
    setFormData({
      ...formData,
      gallery: formData.gallery?.filter((_, i) => i !== index),
    });
  };

  const addKeyword = () => {
    if (keywordInput.trim()) {
      setFormData({
        ...formData,
        seoKeywords: [...(formData.seoKeywords || []), keywordInput.trim()],
      });
      setKeywordInput('');
    }
  };

  const removeKeyword = (index: number) => {
    setFormData({
      ...formData,
      seoKeywords: formData.seoKeywords?.filter((_, i) => i !== index),
    });
  };

  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Services Management</h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage all service pages with complete control over every section
              </p>
            </div>
            <Button
              onClick={() => {
                resetForm();
                setIsModalOpen(true);
              }}
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Service
            </Button>
          </div>

          {/* Services Grid */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {isLoading ? (
              <div className="p-8 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-500">Loading services...</p>
              </div>
            ) : data?.data?.data?.length ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {data.data.data.map((service: Service) => (
                  <Card key={service._id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          {service.icon && (
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                              <span className="text-2xl">{service.icon}</span>
                            </div>
                          )}
                          <CardTitle className="text-lg">{service.title}</CardTitle>
                          <CardDescription className="mt-1">{service.slug}</CardDescription>
                        </div>
                        {!service.isActive && <Badge variant="destructive">Inactive</Badge>}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                        {service.shortDescription || service.description}
                      </p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(service)}>
                          <PencilIcon className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => confirmDelete(service._id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <TrashIcon className="h-4 w-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <WrenchScrewdriverIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No services found</p>
              </div>
            )}
          </div>

          {/* Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 z-50 overflow-y-auto">
              <div className="flex items-start justify-center min-h-screen px-4 pt-4 pb-20">
                <div
                  className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                  onClick={() => setIsModalOpen(false)}
                />
                <div className="relative bg-white rounded-lg max-w-6xl w-full shadow-xl">
                  <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between z-10">
                    <h3 className="text-xl font-semibold">
                      {editingService ? 'Edit Service' : 'Add New Service'}
                    </h3>
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="text-gray-400 hover:text-gray-500"
                    >
                      <XMarkIcon className="h-6 w-6" />
                    </button>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="px-6 py-4 max-h-[calc(100vh-200px)] overflow-y-auto">
                      <Tabs defaultValue="basic" className="w-full">
                        <TabsList className="grid w-full grid-cols-7">
                          <TabsTrigger value="basic">Basic</TabsTrigger>
                          <TabsTrigger value="hero">Hero</TabsTrigger>
                          <TabsTrigger value="features">Features</TabsTrigger>
                          <TabsTrigger value="process">Process</TabsTrigger>
                          <TabsTrigger value="sections">Sections</TabsTrigger>
                          <TabsTrigger value="cta">CTA/FAQ</TabsTrigger>
                          <TabsTrigger value="seo">SEO</TabsTrigger>
                        </TabsList>

                        {/* Basic Tab */}
                        <TabsContent value="basic" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="title">Title *</Label>
                              <Input
                                id="title"
                                required
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              />
                            </div>
                            <div>
                              <Label htmlFor="slug">Slug *</Label>
                              <Input
                                id="slug"
                                required
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                              />
                            </div>
                          </div>

                          <div>
                            <Label htmlFor="shortDescription">Short Description</Label>
                            <Input
                              id="shortDescription"
                              value={formData.shortDescription}
                              onChange={(e) =>
                                setFormData({ ...formData, shortDescription: e.target.value })
                              }
                            />
                          </div>

                          <div>
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                              id="description"
                              required
                              rows={3}
                              value={formData.description}
                              onChange={(e) =>
                                setFormData({ ...formData, description: e.target.value })
                              }
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-4">
                            <div>
                              <Label htmlFor="icon">Icon (emoji)</Label>
                              <Input
                                id="icon"
                                placeholder="🔧"
                                value={formData.icon}
                                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                              />
                            </div>
                            <div>
                              <Label htmlFor="image">Image URL</Label>
                              <Input
                                id="image"
                                type="url"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                              />
                            </div>
                            <div>
                              <Label htmlFor="colorClass">Color Class</Label>
                              <Input
                                id="colorClass"
                                placeholder="from-blue-500 to-indigo-600"
                                value={formData.colorClass}
                                onChange={(e) =>
                                  setFormData({ ...formData, colorClass: e.target.value })
                                }
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="order">Order</Label>
                              <Input
                                id="order"
                                type="number"
                                value={formData.order}
                                onChange={(e) =>
                                  setFormData({ ...formData, order: parseInt(e.target.value) || 0 })
                                }
                              />
                            </div>
                            <div className="flex items-end">
                              <div className="flex items-center space-x-2">
                                <Switch
                                  id="isActive"
                                  checked={formData.isActive}
                                  onCheckedChange={(checked) =>
                                    setFormData({ ...formData, isActive: checked })
                                  }
                                />
                                <Label htmlFor="isActive">Active</Label>
                              </div>
                            </div>
                          </div>

                          <div>
                            <Label htmlFor="content">Full Content (HTML/Markdown)</Label>
                            <Textarea
                              id="content"
                              rows={6}
                              className="font-mono text-sm"
                              value={formData.content}
                              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            />
                          </div>
                        </TabsContent>

                        {/* Hero Tab */}
                        <TabsContent value="hero" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="heroTitle">Hero Title</Label>
                              <Input
                                id="heroTitle"
                                value={formData.heroSection?.title}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    heroSection: {
                                      ...formData.heroSection!,
                                      title: e.target.value,
                                    },
                                  })
                                }
                              />
                            </div>
                            <div>
                              <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
                              <Input
                                id="heroSubtitle"
                                value={formData.heroSection?.subtitle}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    heroSection: {
                                      ...formData.heroSection!,
                                      subtitle: e.target.value,
                                    },
                                  })
                                }
                              />
                            </div>
                          </div>

                          <div>
                            <Label htmlFor="heroDescription">Hero Description</Label>
                            <Textarea
                              id="heroDescription"
                              rows={3}
                              value={formData.heroSection?.description}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  heroSection: {
                                    ...formData.heroSection!,
                                    description: e.target.value,
                                  },
                                })
                              }
                            />
                          </div>

                          <div>
                            <Label htmlFor="heroImage">Hero Image URL</Label>
                            <Input
                              id="heroImage"
                              type="url"
                              value={formData.heroSection?.heroImage}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  heroSection: {
                                    ...formData.heroSection!,
                                    heroImage: e.target.value,
                                  },
                                })
                              }
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="heroCTAText">CTA Button Text</Label>
                              <Input
                                id="heroCTAText"
                                value={formData.heroSection?.ctaText}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    heroSection: {
                                      ...formData.heroSection!,
                                      ctaText: e.target.value,
                                    },
                                  })
                                }
                              />
                            </div>
                            <div>
                              <Label htmlFor="heroCTALink">CTA Button Link</Label>
                              <Input
                                id="heroCTALink"
                                value={formData.heroSection?.ctaLink}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    heroSection: {
                                      ...formData.heroSection!,
                                      ctaLink: e.target.value,
                                    },
                                  })
                                }
                              />
                            </div>
                          </div>
                        </TabsContent>

                        {/* Features Tab */}
                        <TabsContent value="features" className="space-y-4">
                          <div>
                            <Label>Features (bullet points)</Label>
                            <div className="flex gap-2 mt-2">
                              <Input
                                value={featureInput}
                                onChange={(e) => setFeatureInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                                placeholder="Add a feature"
                              />
                              <Button type="button" onClick={addFeature}>
                                Add
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {formData.features?.map((feature, index) => (
                                <Badge key={index} variant="secondary" className="py-1 px-3">
                                  {feature}
                                  <button
                                    type="button"
                                    onClick={() => removeFeature(index)}
                                    className="ml-2 text-red-500 hover:text-red-700"
                                  >
                                    ×
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <Label>Benefits</Label>
                            <div className="flex gap-2 mt-2">
                              <Input
                                value={benefitInput}
                                onChange={(e) => setBenefitInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addBenefit())}
                                placeholder="Add a benefit"
                              />
                              <Button type="button" onClick={addBenefit}>
                                Add
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {formData.benefits?.map((benefit, index) => (
                                <Badge key={index} variant="secondary" className="py-1 px-3">
                                  {benefit}
                                  <button
                                    type="button"
                                    onClick={() => removeBenefit(index)}
                                    className="ml-2 text-red-500 hover:text-red-700"
                                  >
                                    ×
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <Label>Technologies</Label>
                            <div className="flex gap-2 mt-2">
                              <Input
                                value={technologyInput}
                                onChange={(e) => setTechnologyInput(e.target.value)}
                                onKeyPress={(e) =>
                                  e.key === 'Enter' && (e.preventDefault(), addTechnology())
                                }
                                placeholder="Add a technology"
                              />
                              <Button type="button" onClick={addTechnology}>
                                Add
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {formData.technologies?.map((tech, index) => (
                                <Badge key={index} variant="secondary" className="py-1 px-3">
                                  {tech}
                                  <button
                                    type="button"
                                    onClick={() => removeTechnology(index)}
                                    className="ml-2 text-red-500 hover:text-red-700"
                                  >
                                    ×
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <Label>Gallery Images</Label>
                            <div className="flex gap-2 mt-2">
                              <Input
                                value={galleryInput}
                                onChange={(e) => setGalleryInput(e.target.value)}
                                onKeyPress={(e) =>
                                  e.key === 'Enter' && (e.preventDefault(), addGalleryImage())
                                }
                                placeholder="Add image URL"
                              />
                              <Button type="button" onClick={addGalleryImage}>
                                Add
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {formData.gallery?.map((img, index) => (
                                <Badge key={index} variant="secondary" className="py-1 px-3">
                                  {img.substring(0, 30)}...
                                  <button
                                    type="button"
                                    onClick={() => removeGalleryImage(index)}
                                    className="ml-2 text-red-500 hover:text-red-700"
                                  >
                                    ×
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </TabsContent>

                        {/* Process Tab */}
                        <TabsContent value="process" className="space-y-4">
                          <div>
                            <Label>Process Steps (JSON)</Label>
                            <Textarea
                              rows={10}
                              className="font-mono text-sm"
                              value={JSON.stringify(formData.processSteps, null, 2)}
                              onChange={(e) => {
                                try {
                                  const parsed = JSON.parse(e.target.value);
                                  setFormData({ ...formData, processSteps: parsed });
                                } catch (err) {
                                  // Invalid JSON, ignore
                                }
                              }}
                              placeholder={`[\n  {\n    "step": "01",\n    "title": "Discovery",\n    "description": "Understand requirements",\n    "icon": "🔍"\n  }\n]`}
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              Format: Array of objects with step, title, description, icon
                            </p>
                          </div>

                          <div>
                            <Label>Why Choose Us (JSON)</Label>
                            <Textarea
                              rows={10}
                              className="font-mono text-sm"
                              value={JSON.stringify(formData.whyChooseUs, null, 2)}
                              onChange={(e) => {
                                try {
                                  const parsed = JSON.parse(e.target.value);
                                  setFormData({ ...formData, whyChooseUs: parsed });
                                } catch (err) {
                                  // Invalid JSON
                                }
                              }}
                              placeholder={`[\n  {\n    "title": "Expert Team",\n    "description": "Industry professionals",\n    "icon": "👥"\n  }\n]`}
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              Format: Array of objects with title, description, icon
                            </p>
                          </div>
                        </TabsContent>

                        {/* Sections Tab */}
                        <TabsContent value="sections" className="space-y-4">
                          <div>
                            <Label>Service Subsections (JSON)</Label>
                            <Textarea
                              rows={12}
                              className="font-mono text-sm"
                              value={JSON.stringify(formData.servicesSubsections, null, 2)}
                              onChange={(e) => {
                                try {
                                  const parsed = JSON.parse(e.target.value);
                                  setFormData({ ...formData, servicesSubsections: parsed });
                                } catch (err) {
                                  // Invalid JSON
                                }
                              }}
                              placeholder={`[\n  {\n    "title": "Web Development",\n    "description": "Modern responsive websites",\n    "icon": "🌐",\n    "image": "https://...",\n    "features": ["React", "Node.js"]\n  }\n]`}
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              Format: Array of objects with title, description, icon, image, features
                            </p>
                          </div>
                        </TabsContent>

                        {/* CTA/FAQ Tab */}
                        <TabsContent value="cta" className="space-y-4">
                          <div className="space-y-3">
                            <Label>CTA Section</Label>
                            <Input
                              placeholder="CTA Title"
                              value={formData.ctaSection?.title}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  ctaSection: { ...formData.ctaSection!, title: e.target.value },
                                })
                              }
                            />
                            <Textarea
                              placeholder="CTA Description"
                              rows={2}
                              value={formData.ctaSection?.description}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  ctaSection: { ...formData.ctaSection!, description: e.target.value },
                                })
                              }
                            />
                            <div className="grid grid-cols-2 gap-4">
                              <Input
                                placeholder="Primary Button Text"
                                value={formData.ctaSection?.primaryButtonText}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    ctaSection: {
                                      ...formData.ctaSection!,
                                      primaryButtonText: e.target.value,
                                    },
                                  })
                                }
                              />
                              <Input
                                placeholder="Primary Button Link"
                                value={formData.ctaSection?.primaryButtonLink}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    ctaSection: {
                                      ...formData.ctaSection!,
                                      primaryButtonLink: e.target.value,
                                    },
                                  })
                                }
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <Input
                                placeholder="Secondary Button Text"
                                value={formData.ctaSection?.secondaryButtonText}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    ctaSection: {
                                      ...formData.ctaSection!,
                                      secondaryButtonText: e.target.value,
                                    },
                                  })
                                }
                              />
                              <Input
                                placeholder="Secondary Button Link"
                                value={formData.ctaSection?.secondaryButtonLink}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    ctaSection: {
                                      ...formData.ctaSection!,
                                      secondaryButtonLink: e.target.value,
                                    },
                                  })
                                }
                              />
                            </div>
                          </div>

                          <div>
                            <Label>FAQs (JSON)</Label>
                            <Textarea
                              rows={10}
                              className="font-mono text-sm"
                              value={JSON.stringify(formData.faqs, null, 2)}
                              onChange={(e) => {
                                try {
                                  const parsed = JSON.parse(e.target.value);
                                  setFormData({ ...formData, faqs: parsed });
                                } catch (err) {
                                  // Invalid JSON
                                }
                              }}
                              placeholder={`[\n  {\n    "question": "What technologies do you use?",\n    "answer": "We use modern tech stack..."\n  }\n]`}
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              Format: Array of objects with question, answer
                            </p>
                          </div>
                        </TabsContent>

                        {/* SEO Tab */}
                        <TabsContent value="seo" className="space-y-4">
                          <div>
                            <Label htmlFor="seoTitle">SEO Title</Label>
                            <Input
                              id="seoTitle"
                              value={formData.seoTitle}
                              onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                            />
                          </div>

                          <div>
                            <Label htmlFor="seoDescription">SEO Description</Label>
                            <Textarea
                              id="seoDescription"
                              rows={3}
                              value={formData.seoDescription}
                              onChange={(e) =>
                                setFormData({ ...formData, seoDescription: e.target.value })
                              }
                            />
                          </div>

                          <div>
                            <Label>SEO Keywords</Label>
                            <div className="flex gap-2 mt-2">
                              <Input
                                value={keywordInput}
                                onChange={(e) => setKeywordInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
                                placeholder="Add a keyword"
                              />
                              <Button type="button" onClick={addKeyword}>
                                Add
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {formData.seoKeywords?.map((keyword, index) => (
                                <Badge key={index} variant="secondary" className="py-1 px-3">
                                  {keyword}
                                  <button
                                    type="button"
                                    onClick={() => removeKeyword(index)}
                                    className="ml-2 text-red-500 hover:text-red-700"
                                  >
                                    ×
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>

                    <div className="sticky bottom-0 bg-gray-50 border-t px-6 py-4 flex justify-end gap-3">
                      <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit" disabled={isCreating || isUpdating}>
                        {isCreating || isUpdating ? 'Saving...' : editingService ? 'Update' : 'Create'}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Delete Alert Dialog */}
          <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the service.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
