'use client';

import { useState, useEffect } from 'react';
import { Edit, Plus, Trash2 } from 'lucide-react';
import {
  useGetContactInfoQuery,
  useCreateContactInfoMutation,
  useUpdateContactInfoMutation
} from '@/lib/redux/services/contactInfoApi';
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

export default function ContactInfoManager() {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data, isLoading, refetch } = useGetContactInfoQuery();
  const [createContactInfo] = useCreateContactInfoMutation();
  const [updateContactInfo] = useUpdateContactInfoMutation();

  const contactInfoData = data?.data?.contactInfo;

  // Form state
  const [formData, setFormData] = useState({
    phones: [{ label: '', number: '', isPrimary: true }],
    emails: [{ label: '', address: '', isPrimary: true }],
    fullAddress: '',
    street: '',
    city: '',
    state: '',
    country: '',
    zipCode: '',
    weekdays: '',
    saturday: '',
    sunday: '',
    whatsappNumber: '',
    whatsappMessage: '',
    mapUrl: '',
  });

  useEffect(() => {
    if (contactInfoData) {
      setFormData({
        phones: contactInfoData.phones?.length > 0 ? contactInfoData.phones : [{ label: '', number: '', isPrimary: true }],
        emails: contactInfoData.emails?.length > 0 ? contactInfoData.emails : [{ label: '', address: '', isPrimary: true }],
        fullAddress: contactInfoData.address?.fullAddress || '',
        street: contactInfoData.address?.street || '',
        city: contactInfoData.address?.city || '',
        state: contactInfoData.address?.state || '',
        country: contactInfoData.address?.country || '',
        zipCode: contactInfoData.address?.zipCode || '',
        weekdays: contactInfoData.businessHours?.weekdays || '',
        saturday: contactInfoData.businessHours?.saturday || '',
        sunday: contactInfoData.businessHours?.sunday || '',
        whatsappNumber: contactInfoData.whatsapp?.number || '',
        whatsappMessage: contactInfoData.whatsapp?.message || '',
        mapUrl: contactInfoData.mapUrl || '',
      });
    }
  }, [contactInfoData]);

  const handleEdit = () => {
    setIsDialogOpen(true);
  };

  const handleAddPhone = () => {
    setFormData({
      ...formData,
      phones: [...formData.phones, { label: '', number: '', isPrimary: false }],
    });
  };

  const handleRemovePhone = (index: number) => {
    setFormData({
      ...formData,
      phones: formData.phones.filter((_, i) => i !== index),
    });
  };

  const handleAddEmail = () => {
    setFormData({
      ...formData,
      emails: [...formData.emails, { label: '', address: '', isPrimary: false }],
    });
  };

  const handleRemoveEmail = (index: number) => {
    setFormData({
      ...formData,
      emails: formData.emails.filter((_, i) => i !== index),
    });
  };

  const saveContactInfo = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      phones: formData.phones.filter(phone => phone.label && phone.number),
      emails: formData.emails.filter(email => email.label && email.address),
      address: {
        fullAddress: formData.fullAddress,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        zipCode: formData.zipCode,
      },
      businessHours: {
        weekdays: formData.weekdays,
        saturday: formData.saturday,
        sunday: formData.sunday,
      },
      whatsapp: {
        number: formData.whatsappNumber,
        message: formData.whatsappMessage,
      },
      mapUrl: formData.mapUrl,
      isActive: true,
    };

    try {
      if (contactInfoData) {
        await updateContactInfo({ id: contactInfoData._id, data: payload }).unwrap();
        toast({
          title: 'Contact info updated',
          description: 'Contact information has been updated successfully.',
        });
      } else {
        await createContactInfo(payload).unwrap();
        toast({
          title: 'Contact info created',
          description: 'Contact information has been created successfully.',
        });
      }
      setIsDialogOpen(false);
      refetch();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || `Failed to ${contactInfoData ? 'update' : 'create'} contact information`,
        variant: 'destructive',
      });
    }
  };

  return (
    <>
      <Card>
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle>Contact Information</CardTitle>
          {contactInfoData ? (
            <Button onClick={handleEdit} size="sm">
              <Edit className="mr-2 h-4 w-4" /> Edit
            </Button>
          ) : (
            <Button onClick={handleEdit} size="sm">
              <Plus className="mr-2 h-4 w-4" /> Add Contact Info
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : contactInfoData ? (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Phone Numbers</p>
                {contactInfoData.phones?.map((phone: any, index: number) => (
                  <p key={index} className="text-sm">
                    {phone.label}: {phone.number}
                  </p>
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Email Addresses</p>
                {contactInfoData.emails?.map((email: any, index: number) => (
                  <p key={index} className="text-sm">
                    {email.label}: {email.address}
                  </p>
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Address</p>
                <p className="text-sm">{contactInfoData.address?.fullAddress}</p>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground">No contact information found.</p>
          )}
        </CardContent>
      </Card>

      {/* Edit Contact Info Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {contactInfoData ? 'Edit Contact Information' : 'Add Contact Information'}
            </DialogTitle>
            <DialogDescription>
              {contactInfoData
                ? 'Update your contact information below.'
                : 'Fill in your contact information below.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={saveContactInfo} className="space-y-4">
            <div className="grid gap-4 py-4">
              {/* Phone Numbers */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold">Phone Numbers</h4>
                  <Button type="button" size="sm" variant="outline" onClick={handleAddPhone}>
                    <Plus className="h-4 w-4 mr-1" /> Add Phone
                  </Button>
                </div>
                {formData.phones.map((phone, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Label (e.g., Main, Toll-Free)"
                      value={phone.label}
                      onChange={(e) => {
                        const newPhones = formData.phones.map((phone, i) =>
                          i === index ? { ...phone, label: e.target.value } : phone
                        );
                        setFormData({ ...formData, phones: newPhones });
                      }}
                    />
                    <Input
                      placeholder="Number"
                      value={phone.number}
                      onChange={(e) => {
                        const newPhones = formData.phones.map((phone, i) =>
                          i === index ? { ...phone, number: e.target.value } : phone
                        );
                        setFormData({ ...formData, phones: newPhones });
                      }}
                    />
                    {formData.phones.length > 1 && (
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() => handleRemovePhone(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {/* Email Addresses */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold">Email Addresses</h4>
                  <Button type="button" size="sm" variant="outline" onClick={handleAddEmail}>
                    <Plus className="h-4 w-4 mr-1" /> Add Email
                  </Button>
                </div>
                {formData.emails.map((email, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Label (e.g., General, Support)"
                      value={email.label}
                      onChange={(e) => {
                        const newEmails = formData.emails.map((email, i) =>
                          i === index ? { ...email, label: e.target.value } : email
                        );
                        setFormData({ ...formData, emails: newEmails });
                      }}
                    />
                    <Input
                      type="email"
                      placeholder="Email Address"
                      value={email.address}
                      onChange={(e) => {
                        const newEmails = formData.emails.map((email, i) =>
                          i === index ? { ...email, address: e.target.value } : email
                        );
                        setFormData({ ...formData, emails: newEmails });
                      }}
                    />
                    {formData.emails.length > 1 && (
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() => handleRemoveEmail(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {/* Address */}
              <div className="space-y-2">
                <h4 className="font-semibold">Address</h4>
                <div className="grid gap-2">
                  <Label htmlFor="fullAddress">Full Address *</Label>
                  <Textarea
                    id="fullAddress"
                    value={formData.fullAddress}
                    onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
                    rows={2}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="street">Street</Label>
                    <Input
                      id="street"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">Zip Code</Label>
                    <Input
                      id="zipCode"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="space-y-2">
                <h4 className="font-semibold">Business Hours</h4>
                <div className="grid gap-2">
                  <div>
                    <Label htmlFor="weekdays">Weekdays</Label>
                    <Input
                      id="weekdays"
                      value={formData.weekdays}
                      onChange={(e) => setFormData({ ...formData, weekdays: e.target.value })}
                      placeholder="Mon - Fri: 9:00 AM - 6:00 PM"
                    />
                  </div>
                  <div>
                    <Label htmlFor="saturday">Saturday</Label>
                    <Input
                      id="saturday"
                      value={formData.saturday}
                      onChange={(e) => setFormData({ ...formData, saturday: e.target.value })}
                      placeholder="Sat: 10:00 AM - 4:00 PM"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sunday">Sunday</Label>
                    <Input
                      id="sunday"
                      value={formData.sunday}
                      onChange={(e) => setFormData({ ...formData, sunday: e.target.value })}
                      placeholder="Sun: Closed"
                    />
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="space-y-2">
                <h4 className="font-semibold">WhatsApp</h4>
                <div className="grid gap-2">
                  <div>
                    <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                    <Input
                      id="whatsappNumber"
                      value={formData.whatsappNumber}
                      onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                      placeholder="+1234567890"
                    />
                  </div>
                  <div>
                    <Label htmlFor="whatsappMessage">Default Message</Label>
                    <Input
                      id="whatsappMessage"
                      value={formData.whatsappMessage}
                      onChange={(e) => setFormData({ ...formData, whatsappMessage: e.target.value })}
                      placeholder="Hi! I'm interested in your services."
                    />
                  </div>
                </div>
              </div>

              {/* Map URL */}
              <div className="grid gap-2">
                <Label htmlFor="mapUrl">Google Maps Embed URL</Label>
                <Textarea
                  id="mapUrl"
                  value={formData.mapUrl}
                  onChange={(e) => setFormData({ ...formData, mapUrl: e.target.value })}
                  rows={2}
                  placeholder="https://www.google.com/maps/embed?pb=..."
                />
                <p className="text-xs text-muted-foreground">
                  Get embed URL from Google Maps: Share {'>'} Embed a map
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">
                {contactInfoData ? 'Save Changes' : 'Add Contact Info'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
