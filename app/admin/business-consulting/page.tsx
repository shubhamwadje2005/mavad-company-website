'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  useGetBusinessConsultingQuery,
  useUpdateHeroSectionMutation,
  useAddServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useAddProcessStepMutation,
  useUpdateProcessStepMutation,
  useDeleteProcessStepMutation,
  useAddBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
  useAddIndustryMutation,
  useUpdateIndustryMutation,
  useDeleteIndustryMutation,
  useAddCaseStudyMutation,
  useUpdateCaseStudyMutation,
  useDeleteCaseStudyMutation,
} from '@/lib/redux/services/businessConsultingApi';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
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
import { useToast } from '@/hooks/use-toast';

type SectionType = 'hero' | 'services' | 'process' | 'benefits' | 'industries' | 'caseStudies';

export default function BusinessConsultingPage() {
  const { data, isLoading, refetch } = useGetBusinessConsultingQuery({});
  const { toast } = useToast();

  const [updateHeroSection] = useUpdateHeroSectionMutation();

  const [addService] = useAddServiceMutation();
  const [updateService] = useUpdateServiceMutation();
  const [deleteService] = useDeleteServiceMutation();

  const [addProcessStep] = useAddProcessStepMutation();
  const [updateProcessStep] = useUpdateProcessStepMutation();
  const [deleteProcessStep] = useDeleteProcessStepMutation();

  const [addBenefit] = useAddBenefitMutation();
  const [updateBenefit] = useUpdateBenefitMutation();
  const [deleteBenefit] = useDeleteBenefitMutation();

  const [addIndustry] = useAddIndustryMutation();
  const [updateIndustry] = useUpdateIndustryMutation();
  const [deleteIndustry] = useDeleteIndustryMutation();

  const [addCaseStudy] = useAddCaseStudyMutation();
  const [updateCaseStudy] = useUpdateCaseStudyMutation();
  const [deleteCaseStudy] = useDeleteCaseStudyMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionType>('services');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ section: SectionType; index: number } | null>(null);
  const [featureInput, setFeatureInput] = useState('');
  const [resultInput, setResultInput] = useState('');

  const businessConsulting = data?.data?.businessConsulting;

  const handleOpenModal = (section: SectionType, index: number | null = null) => {
    setActiveSection(section);
    setEditingIndex(index);

    if (index !== null && businessConsulting) {
      const sectionData = businessConsulting[section];
      if (sectionData && sectionData[index]) {
        setFormData({ ...sectionData[index] });
      }
    } else {
      // Initialize empty form based on section
      setFormData(getEmptyFormData(section));
    }

    setIsModalOpen(true);
  };

  const getEmptyFormData = (section: SectionType) => {
    switch (section) {
      case 'hero':
        return { title: '', subtitle: '', description: '', bannerImage: '' };
      case 'services':
        return { icon: '', title: '', description: '', features: [], order: 0 };
      case 'process':
        return { step: '', title: '', description: '', order: 0 };
      case 'benefits':
        return { icon: '', title: '', description: '', order: 0 };
      case 'industries':
        return { name: '', order: 0 };
      case 'caseStudies':
        return { title: '', description: '', image: '', results: [], industry: '', order: 0 };
      default:
        return {};
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let result;

      if (editingIndex !== null || activeSection === 'hero') {
        // Update
        switch (activeSection) {
          case 'hero':
            result = await updateHeroSection(formData).unwrap();
            break;
          case 'services':
            result = await updateService({ index: editingIndex, data: formData }).unwrap();
            break;
          case 'process':
            result = await updateProcessStep({ index: editingIndex, data: formData }).unwrap();
            break;
          case 'benefits':
            result = await updateBenefit({ index: editingIndex, data: formData }).unwrap();
            break;
          case 'industries':
            result = await updateIndustry({ index: editingIndex, data: formData }).unwrap();
            break;
          case 'caseStudies':
            result = await updateCaseStudy({ index: editingIndex, data: formData }).unwrap();
            break;
        }
        toast({
          title: 'Success',
          description: `${getSectionLabel(activeSection)} updated successfully`,
        });
      } else {
        // Create
        switch (activeSection) {
          case 'services':
            result = await addService(formData).unwrap();
            break;
          case 'process':
            result = await addProcessStep(formData).unwrap();
            break;
          case 'benefits':
            result = await addBenefit(formData).unwrap();
            break;
          case 'industries':
            result = await addIndustry(formData).unwrap();
            break;
          case 'caseStudies':
            result = await addCaseStudy(formData).unwrap();
            break;
        }
        toast({
          title: 'Success',
          description: `${getSectionLabel(activeSection)} created successfully`,
        });
      }

      refetch();
      setIsModalOpen(false);
      setFormData({});
      setFeatureInput('');
      setResultInput('');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error?.data?.message || 'Failed to save. Please try again.',
      });
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;

    try {
      switch (itemToDelete.section) {
        case 'services':
          await deleteService(itemToDelete.index).unwrap();
          break;
        case 'process':
          await deleteProcessStep(itemToDelete.index).unwrap();
          break;
        case 'benefits':
          await deleteBenefit(itemToDelete.index).unwrap();
          break;
        case 'industries':
          await deleteIndustry(itemToDelete.index).unwrap();
          break;
        case 'caseStudies':
          await deleteCaseStudy(itemToDelete.index).unwrap();
          break;
      }

      toast({
        title: 'Success',
        description: `${getSectionLabel(itemToDelete.section)} deleted successfully`,
      });

      refetch();
      setDeleteDialogOpen(false);
      setItemToDelete(null);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error?.data?.message || 'Failed to delete. Please try again.',
      });
    }
  };

  const confirmDelete = (section: SectionType, index: number) => {
    setItemToDelete({ section, index });
    setDeleteDialogOpen(true);
  };

  const getSectionLabel = (section: SectionType) => {
    const labels = {
      hero: 'Hero Section',
      services: 'Service',
      process: 'Process Step',
      benefits: 'Benefit',
      industries: 'Industry',
      caseStudies: 'Case Study',
    };
    return labels[section];
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setFormData({
        ...formData,
        features: [...(formData.features || []), featureInput.trim()],
      });
      setFeatureInput('');
    }
  };

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features?.filter((_: any, i: number) => i !== index),
    });
  };

  const addResult = () => {
    if (resultInput.trim()) {
      setFormData({
        ...formData,
        results: [...(formData.results || []), resultInput.trim()],
      });
      setResultInput('');
    }
  };

  const removeResult = (index: number) => {
    setFormData({
      ...formData,
      results: formData.results?.filter((_: any, i: number) => i !== index),
    });
  };

  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Business Consulting Management</h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage all sections of the Business Consulting page
              </p>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="hero" className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="hero">Hero</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="process">Process</TabsTrigger>
              <TabsTrigger value="benefits">Benefits</TabsTrigger>
              <TabsTrigger value="industries">Industries</TabsTrigger>
              <TabsTrigger value="caseStudies">Case Studies</TabsTrigger>
            </TabsList>

            {/* Hero Tab */}
            <TabsContent value="hero">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold">Hero Section</h2>
                  <Button onClick={() => {
                    setFormData(businessConsulting?.heroSection || getEmptyFormData('hero'));
                    setActiveSection('hero');
                    setEditingIndex(null);
                    setIsModalOpen(true);
                  }}>
                    <PencilIcon className="h-4 w-4 mr-2" />
                    Edit Hero Section
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Title</Label>
                      <p className="text-lg font-semibold mt-1">{businessConsulting?.heroSection?.title || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Subtitle</Label>
                      <p className="mt-1">{businessConsulting?.heroSection?.subtitle || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Description</Label>
                      <p className="mt-1 text-gray-600">{businessConsulting?.heroSection?.description || 'Not set'}</p>
                    </div>
                    {businessConsulting?.heroSection?.bannerImage && (
                      <div>
                        <Label className="text-sm font-medium text-gray-500">Banner Image</Label>
                        <p className="mt-1 text-sm text-gray-500">{businessConsulting.heroSection.bannerImage}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Services Tab */}
            <TabsContent value="services">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold">Consulting Services</h2>
                  <Button onClick={() => handleOpenModal('services')}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Service
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {businessConsulting?.services?.map((service: any, index: number) => (
                      <Card key={index}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="text-sm text-gray-500 mb-2">Icon: {service.icon}</div>
                              <CardTitle className="text-lg">{service.title}</CardTitle>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                          {service.features && service.features.length > 0 && (
                            <div className="mb-4">
                              <p className="text-xs font-medium text-gray-500 mb-2">Features:</p>
                              <div className="flex flex-wrap gap-1">
                                {service.features.map((feature: string, idx: number) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {feature}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleOpenModal('services', index)}>
                              <PencilIcon className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => confirmDelete('services', index)}
                              className="text-red-600"
                            >
                              <TrashIcon className="h-4 w-4 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Process Tab */}
            <TabsContent value="process">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold">Consulting Process</h2>
                  <Button onClick={() => handleOpenModal('process')}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Process Step
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {businessConsulting?.process?.map((step: any, index: number) => (
                      <Card key={index}>
                        <CardHeader>
                          <div className="text-2xl font-bold text-blue-600 mb-2">{step.step}</div>
                          <CardTitle className="text-lg">{step.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-600 mb-4">{step.description}</p>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleOpenModal('process', index)}>
                              <PencilIcon className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => confirmDelete('process', index)}
                              className="text-red-600"
                            >
                              <TrashIcon className="h-4 w-4 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Benefits Tab */}
            <TabsContent value="benefits">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold">Benefits</h2>
                  <Button onClick={() => handleOpenModal('benefits')}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Benefit
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {businessConsulting?.benefits?.map((benefit: any, index: number) => (
                      <Card key={index}>
                        <CardHeader>
                          <div className="text-sm text-gray-500 mb-2">Icon: {benefit.icon}</div>
                          <CardTitle className="text-lg">{benefit.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-600 mb-4">{benefit.description}</p>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleOpenModal('benefits', index)}>
                              <PencilIcon className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => confirmDelete('benefits', index)}
                              className="text-red-600"
                            >
                              <TrashIcon className="h-4 w-4 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Industries Tab */}
            <TabsContent value="industries">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold">Industries</h2>
                  <Button onClick={() => handleOpenModal('industries')}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Industry
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {businessConsulting?.industries?.map((industry: any, index: number) => (
                      <Card key={index}>
                        <CardHeader>
                          <CardTitle className="text-lg">{industry.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleOpenModal('industries', index)}>
                              <PencilIcon className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => confirmDelete('industries', index)}
                              className="text-red-600"
                            >
                              <TrashIcon className="h-4 w-4 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Case Studies Tab */}
            <TabsContent value="caseStudies">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold">Case Studies</h2>
                  <Button onClick={() => handleOpenModal('caseStudies')}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Case Study
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {businessConsulting?.caseStudies?.map((caseStudy: any, index: number) => (
                      <Card key={index}>
                        <CardHeader>
                          <CardTitle className="text-lg">{caseStudy.title}</CardTitle>
                          <CardDescription>Industry: {caseStudy.industry}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-600 mb-3">{caseStudy.description}</p>
                          {caseStudy.image && (
                            <div className="mb-3">
                              <p className="text-xs text-gray-500">Image: {caseStudy.image}</p>
                            </div>
                          )}
                          {caseStudy.results && caseStudy.results.length > 0 && (
                            <div className="mb-4">
                              <p className="text-xs font-medium text-gray-500 mb-2">Results:</p>
                              <div className="flex flex-wrap gap-1">
                                {caseStudy.results.map((result: string, idx: number) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {result}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleOpenModal('caseStudies', index)}>
                              <PencilIcon className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => confirmDelete('caseStudies', index)}
                              className="text-red-600"
                            >
                              <TrashIcon className="h-4 w-4 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>

          {/* Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 z-50 overflow-y-auto">
              <div className="flex items-start justify-center min-h-screen px-4 pt-4 pb-20">
                <div
                  className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                  onClick={() => setIsModalOpen(false)}
                />
                <div className="relative bg-white rounded-lg max-w-2xl w-full shadow-xl">
                  <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
                    <h3 className="text-xl font-semibold">
                      {editingIndex !== null ? 'Edit' : 'Add'} {getSectionLabel(activeSection)}
                    </h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                      ×
                    </button>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="px-6 py-4 max-h-[calc(100vh-200px)] overflow-y-auto">
                      {/* Hero Form */}
                      {activeSection === 'hero' && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="title">Title *</Label>
                            <Input
                              id="title"
                              required
                              value={formData.title || ''}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              placeholder="Strategic Business Consulting"
                            />
                          </div>
                          <div>
                            <Label htmlFor="subtitle">Subtitle *</Label>
                            <Input
                              id="subtitle"
                              required
                              value={formData.subtitle || ''}
                              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                              placeholder="Business Consulting"
                            />
                          </div>
                          <div>
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                              id="description"
                              required
                              rows={5}
                              value={formData.description || ''}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Empowering businesses with strategic insights..."
                            />
                          </div>
                          <div>
                            <Label htmlFor="bannerImage">Banner Image URL</Label>
                            <Input
                              id="bannerImage"
                              type="url"
                              value={formData.bannerImage || ''}
                              onChange={(e) => setFormData({ ...formData, bannerImage: e.target.value })}
                              placeholder="https://example.com/banner.jpg"
                            />
                          </div>
                        </div>
                      )}

                      {/* Services Form */}
                      {activeSection === 'services' && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="icon">Icon *</Label>
                            <Input
                              id="icon"
                              required
                              value={formData.icon || ''}
                              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                              placeholder="Target, BarChart3, TrendingUp, Users, Lightbulb, Shield, Clock, Award"
                            />
                          </div>
                          <div>
                            <Label htmlFor="title">Title *</Label>
                            <Input
                              id="title"
                              required
                              value={formData.title || ''}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              placeholder="Service Title"
                            />
                          </div>
                          <div>
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                              id="description"
                              required
                              value={formData.description || ''}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Service description"
                            />
                          </div>
                          <div>
                            <Label>Features</Label>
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
                              {formData.features?.map((feature: string, index: number) => (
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
                            <Label htmlFor="order">Order</Label>
                            <Input
                              id="order"
                              type="number"
                              value={formData.order || 0}
                              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                            />
                          </div>
                        </div>
                      )}

                      {/* Process Form */}
                      {activeSection === 'process' && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="step">Step Number *</Label>
                            <Input
                              id="step"
                              required
                              placeholder="01"
                              value={formData.step || ''}
                              onChange={(e) => setFormData({ ...formData, step: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label htmlFor="title">Title *</Label>
                            <Input
                              id="title"
                              required
                              value={formData.title || ''}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              placeholder="Step Title"
                            />
                          </div>
                          <div>
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                              id="description"
                              required
                              value={formData.description || ''}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Step description"
                            />
                          </div>
                          <div>
                            <Label htmlFor="order">Order</Label>
                            <Input
                              id="order"
                              type="number"
                              value={formData.order || 0}
                              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                            />
                          </div>
                        </div>
                      )}

                      {/* Benefits Form */}
                      {activeSection === 'benefits' && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="icon">Icon *</Label>
                            <Input
                              id="icon"
                              required
                              value={formData.icon || ''}
                              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                              placeholder="Target, BarChart3, TrendingUp, Users, Lightbulb, Shield, Clock, Award"
                            />
                          </div>
                          <div>
                            <Label htmlFor="title">Title *</Label>
                            <Input
                              id="title"
                              required
                              value={formData.title || ''}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              placeholder="Benefit Title"
                            />
                          </div>
                          <div>
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                              id="description"
                              required
                              value={formData.description || ''}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Benefit description"
                            />
                          </div>
                          <div>
                            <Label htmlFor="order">Order</Label>
                            <Input
                              id="order"
                              type="number"
                              value={formData.order || 0}
                              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                            />
                          </div>
                        </div>
                      )}

                      {/* Industries Form */}
                      {activeSection === 'industries' && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="name">Industry Name *</Label>
                            <Input
                              id="name"
                              required
                              value={formData.name || ''}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="Technology, Healthcare, Finance, etc."
                            />
                          </div>
                          <div>
                            <Label htmlFor="order">Order</Label>
                            <Input
                              id="order"
                              type="number"
                              value={formData.order || 0}
                              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                            />
                          </div>
                        </div>
                      )}

                      {/* Case Studies Form */}
                      {activeSection === 'caseStudies' && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="title">Title *</Label>
                            <Input
                              id="title"
                              required
                              value={formData.title || ''}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              placeholder="Case Study Title"
                            />
                          </div>
                          <div>
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                              id="description"
                              required
                              value={formData.description || ''}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Case study description"
                            />
                          </div>
                          <div>
                            <Label htmlFor="image">Image URL *</Label>
                            <Input
                              id="image"
                              type="url"
                              required
                              value={formData.image || ''}
                              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                              placeholder="https://example.com/casestudy.jpg"
                            />
                          </div>
                          <div>
                            <Label htmlFor="industry">Industry *</Label>
                            <Input
                              id="industry"
                              required
                              value={formData.industry || ''}
                              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                              placeholder="Technology, Healthcare, Finance, etc."
                            />
                          </div>
                          <div>
                            <Label>Results</Label>
                            <div className="flex gap-2 mt-2">
                              <Input
                                value={resultInput}
                                onChange={(e) => setResultInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addResult())}
                                placeholder="Add a result"
                              />
                              <Button type="button" onClick={addResult}>
                                Add
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {formData.results?.map((result: string, index: number) => (
                                <Badge key={index} variant="secondary" className="py-1 px-3">
                                  {result}
                                  <button
                                    type="button"
                                    onClick={() => removeResult(index)}
                                    className="ml-2 text-red-500 hover:text-red-700"
                                  >
                                    ×
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="order">Order</Label>
                            <Input
                              id="order"
                              type="number"
                              value={formData.order || 0}
                              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="sticky bottom-0 bg-gray-50 border-t px-6 py-4 flex justify-end gap-3">
                      <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">{editingIndex !== null ? 'Update' : 'Create'}</Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Delete Confirmation Dialog */}
          <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete this item.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
