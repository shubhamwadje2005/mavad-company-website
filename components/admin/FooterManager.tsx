'use client';

import { useState, useEffect } from 'react';
import { Edit, Plus, Trash2 } from 'lucide-react';
import {
  useGetFooterQuery,
  useCreateFooterMutation,
  useUpdateFooterMutation
} from '@/lib/redux/services/footerApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function FooterManager() {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data, isLoading, refetch } = useGetFooterQuery();
  const [createFooter] = useCreateFooterMutation();
  const [updateFooter] = useUpdateFooterMutation();

  const footerData = data?.data?.footer;

  // Form state
  const [formData, setFormData] = useState({
    companyName: '',
    tagline: '',
    description: '',
    logoUrl: '',
    email: '',
    phone: '',
    address: '',
    socialFacebook: '',
    socialTwitter: '',
    socialLinkedin: '',
    socialInstagram: '',
    socialYoutube: '',
    quickLinks: [{ label: '', url: '' }],
    services: [{ label: '', url: '' }],
    copyright: '',
  });

  useEffect(() => {
    if (footerData) {
      setFormData({
        companyName: footerData.companyName || '',
        tagline: footerData.tagline || '',
        description: footerData.description || '',
        logoUrl: footerData.logoUrl || '',
        email: footerData.email || '',
        phone: footerData.phone || '',
        address: footerData.address || '',
        socialFacebook: footerData.socialLinks?.facebook || '',
        socialTwitter: footerData.socialLinks?.twitter || '',
        socialLinkedin: footerData.socialLinks?.linkedin || '',
        socialInstagram: footerData.socialLinks?.instagram || '',
        socialYoutube: footerData.socialLinks?.youtube || '',
        quickLinks: footerData.quickLinks?.length > 0 ? footerData.quickLinks : [{ label: '', url: '' }],
        services: footerData.services?.length > 0 ? footerData.services : [{ label: '', url: '' }],
        copyright: footerData.copyright || '',
      });
    }
  }, [footerData]);

  const handleEdit = () => {
    setIsDialogOpen(true);
  };

  const handleAddQuickLink = () => {
    setFormData({
      ...formData,
      quickLinks: [...formData.quickLinks, { label: '', url: '' }],
    });
  };

  const handleRemoveQuickLink = (index: number) => {
    setFormData({
      ...formData,
      quickLinks: formData.quickLinks.filter((_, i) => i !== index),
    });
  };

  const handleAddService = () => {
    setFormData({
      ...formData,
      services: [...formData.services, { label: '', url: '' }],
    });
  };

  const handleRemoveService = (index: number) => {
    setFormData({
      ...formData,
      services: formData.services.filter((_, i) => i !== index),
    });
  };

  const saveFooter = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      companyName: formData.companyName,
      tagline: formData.tagline,
      description: formData.description,
      logoUrl: formData.logoUrl,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      socialLinks: {
        facebook: formData.socialFacebook,
        twitter: formData.socialTwitter,
        linkedin: formData.socialLinkedin,
        instagram: formData.socialInstagram,
        youtube: formData.socialYoutube,
      },
      quickLinks: formData.quickLinks.filter(link => link.label && link.url),
      services: formData.services.filter(service => service.label && service.url),
      copyright: formData.copyright,
      isActive: true,
    };

    try {
      if (footerData) {
        await updateFooter({ id: footerData._id, data: payload }).unwrap();
        toast({
          title: 'Footer updated',
          description: 'Footer has been updated successfully.',
        });
      } else {
        await createFooter(payload).unwrap();
        toast({
          title: 'Footer created',
          description: 'Footer has been created successfully.',
        });
      }
      setIsDialogOpen(false);
      refetch();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || `Failed to ${footerData ? 'update' : 'create'} footer`,
        variant: 'destructive',
      });
    }
  };

  return (
    <>
      <Card>
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle>Footer Information</CardTitle>
          {footerData ? (
            <Button onClick={handleEdit} size="sm">
              <Edit className="mr-2 h-4 w-4" /> Edit
            </Button>
          ) : (
            <Button onClick={handleEdit} size="sm">
              <Plus className="mr-2 h-4 w-4" /> Add Footer
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : footerData ? (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Company Name</p>
                <p className="text-lg font-semibold">{footerData.companyName}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Email</p>
                <p>{footerData.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Phone</p>
                <p>{footerData.phone}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Copyright</p>
                <p className="text-sm">{footerData.copyright}</p>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground">No footer information found.</p>
          )}
        </CardContent>
      </Card>

      {/* Edit Footer Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {footerData ? 'Edit Footer' : 'Add Footer'}
            </DialogTitle>
            <DialogDescription>
              {footerData
                ? 'Update your footer information below.'
                : 'Fill in your footer information below.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={saveFooter} className="space-y-4">
            <div className="grid gap-4 py-4">
              {/* Company Info */}
              <div className="space-y-2">
                <h4 className="font-semibold">Company Information</h4>
                <div className="grid gap-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="tagline">Tagline</Label>
                  <Input
                    id="tagline"
                    value={formData.tagline}
                    onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                    placeholder="Your company tagline"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="logoUrl">Logo URL</Label>
                  <Input
                    id="logoUrl"
                    value={formData.logoUrl}
                    onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                    placeholder="https://example.com/logo.png"
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter the URL of your logo image. Leave empty to use default logo.
                  </p>
                  {formData.logoUrl && (
                    <div className="mt-2">
                      <img
                        src={formData.logoUrl}
                        alt="Logo preview"
                        className="h-16 w-16 object-contain border rounded"
                        onError={(e) => {
                          e.currentTarget.src = '';
                          e.currentTarget.alt = 'Invalid image URL';
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-2">
                <h4 className="font-semibold">Contact Information</h4>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-2">
                <h4 className="font-semibold">Social Media Links</h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="facebook">Facebook</Label>
                    <Input
                      id="facebook"
                      value={formData.socialFacebook}
                      onChange={(e) => setFormData({ ...formData, socialFacebook: e.target.value })}
                      placeholder="https://facebook.com/..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="twitter">Twitter</Label>
                    <Input
                      id="twitter"
                      value={formData.socialTwitter}
                      onChange={(e) => setFormData({ ...formData, socialTwitter: e.target.value })}
                      placeholder="https://twitter.com/..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="linkedin">LinkedIn</Label>
                    <Input
                      id="linkedin"
                      value={formData.socialLinkedin}
                      onChange={(e) => setFormData({ ...formData, socialLinkedin: e.target.value })}
                      placeholder="https://linkedin.com/..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      value={formData.socialInstagram}
                      onChange={(e) => setFormData({ ...formData, socialInstagram: e.target.value })}
                      placeholder="https://instagram.com/..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="youtube">YouTube</Label>
                    <Input
                      id="youtube"
                      value={formData.socialYoutube}
                      onChange={(e) => setFormData({ ...formData, socialYoutube: e.target.value })}
                      placeholder="https://youtube.com/..."
                    />
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold">Quick Links</h4>
                  <Button type="button" size="sm" variant="outline" onClick={handleAddQuickLink}>
                    <Plus className="h-4 w-4 mr-1" /> Add Link
                  </Button>
                </div>
                {formData.quickLinks.map((link, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Label"
                      value={link.label}
                      onChange={(e) => {
                        const newLinks = formData.quickLinks.map((link, i) =>
                          i === index ? { ...link, label: e.target.value } : link
                        );
                        setFormData({ ...formData, quickLinks: newLinks });
                      }}
                    />
                    <Input
                      placeholder="URL"
                      value={link.url}
                      onChange={(e) => {
                        const newLinks = formData.quickLinks.map((link, i) =>
                          i === index ? { ...link, url: e.target.value } : link
                        );
                        setFormData({ ...formData, quickLinks: newLinks });
                      }}
                    />
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() => handleRemoveQuickLink(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Services Links */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold">Services Links</h4>
                  <Button type="button" size="sm" variant="outline" onClick={handleAddService}>
                    <Plus className="h-4 w-4 mr-1" /> Add Service
                  </Button>
                </div>
                {formData.services.map((service, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Service Name"
                      value={service.label}
                      onChange={(e) => {
                        const newServices = formData.services.map((service, i) =>
                          i === index ? { ...service, label: e.target.value } : service
                        );
                        setFormData({ ...formData, services: newServices });
                      }}
                    />
                    <Input
                      placeholder="URL"
                      value={service.url}
                      onChange={(e) => {
                        const newServices = formData.services.map((service, i) =>
                          i === index ? { ...service, url: e.target.value } : service
                        );
                        setFormData({ ...formData, services: newServices });
                      }}
                    />
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() => handleRemoveService(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Copyright */}
              <div className="grid gap-2">
                <Label htmlFor="copyright">Copyright Text</Label>
                <Input
                  id="copyright"
                  value={formData.copyright}
                  onChange={(e) => setFormData({ ...formData, copyright: e.target.value })}
                  placeholder="© 2024 Your Company. All rights reserved."
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">
                {footerData ? 'Save Changes' : 'Add Footer'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
