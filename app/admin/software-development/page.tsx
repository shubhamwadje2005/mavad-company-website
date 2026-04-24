'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  useGetSoftwareDevelopmentQuery,
  useUpdateHeroSectionMutation,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useCreateTechnologyMutation,
  useUpdateTechnologyMutation,
  useDeleteTechnologyMutation,
  useCreateProcessStepMutation,
  useUpdateProcessStepMutation,
  useDeleteProcessStepMutation,
  useCreateBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
  type HeroSection,
  type Service,
  type Technology,
  type ProcessStep,
  type Benefit,
  type Project,
} from '@/lib/redux/services/softwareDevelopmentApi';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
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
import { useToast } from '@/hooks/use-toast';

type SectionType = 'hero' | 'services' | 'technologies' | 'process' | 'benefits' | 'projects';

export default function SoftwareDevelopmentPage() {
  const { data, isLoading, refetch } = useGetSoftwareDevelopmentQuery();
  const { toast } = useToast();

  const [updateHeroSection] = useUpdateHeroSectionMutation();
  const [createService] = useCreateServiceMutation();
  const [updateService] = useUpdateServiceMutation();
  const [deleteService] = useDeleteServiceMutation();

  const [createTechnology] = useCreateTechnologyMutation();
  const [updateTechnology] = useUpdateTechnologyMutation();
  const [deleteTechnology] = useDeleteTechnologyMutation();

  const [createProcessStep] = useCreateProcessStepMutation();
  const [updateProcessStep] = useUpdateProcessStepMutation();
  const [deleteProcessStep] = useDeleteProcessStepMutation();

  const [createBenefit] = useCreateBenefitMutation();
  const [updateBenefit] = useUpdateBenefitMutation();
  const [deleteBenefit] = useDeleteBenefitMutation();

  const [createProject] = useCreateProjectMutation();
  const [updateProject] = useUpdateProjectMutation();
  const [deleteProject] = useDeleteProjectMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionType>('services');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ section: SectionType; index: number } | null>(null);
  const [featureInput, setFeatureInput] = useState('');
  const [techStackInput, setTechStackInput] = useState('');

  const softwareDevelopment = data?.data?.softwareDevelopment;

  const handleOpenModal = (section: SectionType, index: number | null = null) => {
    setActiveSection(section);
    setEditingIndex(index);

    if (index !== null && softwareDevelopment) {
      const sectionData = softwareDevelopment[section];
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
      case 'technologies':
        return { name: '', category: '', description: '', logo: '', order: 0 };
      case 'process':
        return { step: '', title: '', description: '', order: 0 };
      case 'benefits':
        return { icon: '', title: '', description: '', order: 0 };
      case 'projects':
        return { title: '', description: '', image: '', techStack: [], featured: false, order: 0 };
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
            result = await updateService({ index: editingIndex!, data: formData }).unwrap();
            break;
          case 'technologies':
            result = await updateTechnology({ index: editingIndex!, data: formData }).unwrap();
            break;
          case 'process':
            result = await updateProcessStep({ index: editingIndex!, data: formData }).unwrap();
            break;
          case 'benefits':
            result = await updateBenefit({ index: editingIndex!, data: formData }).unwrap();
            break;
          case 'projects':
            result = await updateProject({ index: editingIndex!, data: formData }).unwrap();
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
            result = await createService(formData).unwrap();
            break;
          case 'technologies':
            result = await createTechnology(formData).unwrap();
            break;
          case 'process':
            result = await createProcessStep(formData).unwrap();
            break;
          case 'benefits':
            result = await createBenefit(formData).unwrap();
            break;
          case 'projects':
            result = await createProject(formData).unwrap();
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
      setTechStackInput('');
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
        case 'technologies':
          await deleteTechnology(itemToDelete.index).unwrap();
          break;
        case 'process':
          await deleteProcessStep(itemToDelete.index).unwrap();
          break;
        case 'benefits':
          await deleteBenefit(itemToDelete.index).unwrap();
          break;
        case 'projects':
          await deleteProject(itemToDelete.index).unwrap();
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
      technologies: 'Technology',
      process: 'Process Step',
      benefits: 'Benefit',
      projects: 'Project',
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

  const addTechStack = () => {
    if (techStackInput.trim()) {
      setFormData({
        ...formData,
        techStack: [...(formData.techStack || []), techStackInput.trim()],
      });
      setTechStackInput('');
    }
  };

  const removeTechStack = (index: number) => {
    setFormData({
      ...formData,
      techStack: formData.techStack?.filter((_: any, i: number) => i !== index),
    });
  };

  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Software Development Management</h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage all sections of the Software Development page
              </p>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="hero" className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="hero">Hero</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="technologies">Technologies</TabsTrigger>
              <TabsTrigger value="process">Process</TabsTrigger>
              <TabsTrigger value="benefits">Benefits</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
            </TabsList>

            {/* Hero Tab */}
            <TabsContent value="hero">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold">Hero Section</h2>
                  <Button onClick={() => {
                    setFormData(softwareDevelopment?.heroSection || getEmptyFormData('hero'));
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
                      <p className="text-lg font-semibold mt-1">{softwareDevelopment?.heroSection?.title || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Subtitle</Label>
                      <p className="mt-1">{softwareDevelopment?.heroSection?.subtitle || 'Not set'}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Description</Label>
                      <p className="mt-1 text-gray-600">{softwareDevelopment?.heroSection?.description || 'Not set'}</p>
                    </div>
                    {softwareDevelopment?.heroSection?.bannerImage && (
                      <div>
                        <Label className="text-sm font-medium text-gray-500">Banner Image</Label>
                        <p className="mt-1 text-sm text-gray-500">{softwareDevelopment.heroSection.bannerImage}</p>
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
                  <h2 className="text-lg font-semibold">Software Development Services</h2>
                  <Button onClick={() => handleOpenModal('services')}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Service
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {softwareDevelopment?.services?.map((service: Service, index: number) => (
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

            {/* Technologies Tab */}
            <TabsContent value="technologies">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold">Technologies</h2>
                  <Button onClick={() => handleOpenModal('technologies')}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Technology
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {softwareDevelopment?.technologies?.map((tech: Technology, index: number) => (
                      <Card key={index}>
                        <CardHeader>
                          <CardTitle className="text-lg">{tech.name}</CardTitle>
                          <CardDescription>{tech.category}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          {tech.description && (
                            <p className="text-sm text-gray-600 mb-3">{tech.description}</p>
                          )}
                          {tech.logo && (
                            <div className="mb-3">
                              <p className="text-xs text-gray-500">Logo: {tech.logo}</p>
                            </div>
                          )}
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleOpenModal('technologies', index)}>
                              <PencilIcon className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => confirmDelete('technologies', index)}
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
                  <h2 className="text-lg font-semibold">Development Process</h2>
                  <Button onClick={() => handleOpenModal('process')}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Process Step
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {softwareDevelopment?.process?.map((step: ProcessStep, index: number) => (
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
                    {softwareDevelopment?.benefits?.map((benefit: Benefit, index: number) => (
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

            {/* Projects Tab */}
            <TabsContent value="projects">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold">Projects</h2>
                  <Button onClick={() => handleOpenModal('projects')}>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Add Project
                  </Button>
                </div>

                {isLoading ? (
                  <div className="text-center py-8">Loading...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {softwareDevelopment?.projects?.map((project: Project, index: number) => (
                      <Card key={index}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <CardTitle className="text-lg flex-1">{project.title}</CardTitle>
                            {project.featured && (
                              <Badge className="bg-yellow-500">Featured</Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                          {project.image && (
                            <div className="mb-3">
                              <p className="text-xs text-gray-500">Image: {project.image}</p>
                            </div>
                          )}
                          {project.techStack && project.techStack.length > 0 && (
                            <div className="mb-4">
                              <p className="text-xs font-medium text-gray-500 mb-2">Tech Stack:</p>
                              <div className="flex flex-wrap gap-1">
                                {project.techStack.map((tech: string, idx: number) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleOpenModal('projects', index)}>
                              <PencilIcon className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => confirmDelete('projects', index)}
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
                              placeholder="Custom Software Development Services"
                            />
                          </div>
                          <div>
                            <Label htmlFor="subtitle">Subtitle *</Label>
                            <Input
                              id="subtitle"
                              required
                              value={formData.subtitle || ''}
                              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                              placeholder="Software Development"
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
                              placeholder="Transform your ideas into powerful software solutions..."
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
                              placeholder="Icon name (e.g., Globe, Smartphone, Database, Cloud, Megaphone, Code)"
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

                      {/* Technologies Form */}
                      {activeSection === 'technologies' && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="name">Name *</Label>
                            <Input
                              id="name"
                              required
                              value={formData.name || ''}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="React, Node.js, Python, etc."
                            />
                          </div>
                          <div>
                            <Label htmlFor="category">Category *</Label>
                            <Input
                              id="category"
                              required
                              value={formData.category || ''}
                              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                              placeholder="e.g., Frontend, Backend, Cloud, Database"
                            />
                          </div>
                          <div>
                            <Label htmlFor="description">Description (Optional)</Label>
                            <Textarea
                              id="description"
                              value={formData.description || ''}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Technology description"
                            />
                          </div>
                          <div>
                            <Label htmlFor="logo">Logo URL (Optional)</Label>
                            <Input
                              id="logo"
                              type="url"
                              value={formData.logo || ''}
                              onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                              placeholder="https://example.com/logo.png"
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
                              placeholder="Icon name (e.g., Zap, Shield, Users, Code)"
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

                      {/* Projects Form */}
                      {activeSection === 'projects' && (
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="title">Title *</Label>
                            <Input
                              id="title"
                              required
                              value={formData.title || ''}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              placeholder="Project Title"
                            />
                          </div>
                          <div>
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                              id="description"
                              required
                              value={formData.description || ''}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Project description"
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
                              placeholder="https://example.com/project.jpg"
                            />
                          </div>
                          <div>
                            <Label>Tech Stack</Label>
                            <div className="flex gap-2 mt-2">
                              <Input
                                value={techStackInput}
                                onChange={(e) => setTechStackInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechStack())}
                                placeholder="Add a technology (e.g., React, Node.js)"
                              />
                              <Button type="button" onClick={addTechStack}>
                                Add
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {formData.techStack?.map((tech: string, index: number) => (
                                <Badge key={index} variant="secondary" className="py-1 px-3">
                                  {tech}
                                  <button
                                    type="button"
                                    onClick={() => removeTechStack(index)}
                                    className="ml-2 text-red-500 hover:text-red-700"
                                  >
                                    ×
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="featured"
                              checked={formData.featured || false}
                              onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                            />
                            <Label htmlFor="featured">Mark as Featured</Label>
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
