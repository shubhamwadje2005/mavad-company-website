'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
import { Loader2, Plus, Pencil, Trash2 } from 'lucide-react';

export default function ValuesEditor() {
  const { data: pageData, isLoading } = useGetAllContentQuery({ pageName: 'careers' });
  const [createContent] = useCreateContentMutation();
  const [updateContent] = useUpdateContentMutation();
  const [deleteContent] = useDeleteContentMutation();

  const [values, setValues] = useState<any[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingValue, setEditingValue] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });

  useEffect(() => {
    if (pageData?.data?.data) {
      const valuesData = pageData.data.data.filter((item: any) => item.sectionName === 'values');
      setValues(valuesData);
    }
  }, [pageData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = {
        pageName: 'careers',
        sectionName: 'values',
        content: formData,
        isActive: true,
      };

      if (editingValue) {
        await updateContent({ id: editingValue._id, data: payload }).unwrap();
      } else {
        await createContent(payload as any).unwrap();
      }

      setIsDialogOpen(false);
      resetForm();
    } catch (error: any) {
      console.error('Failed to save value:', error);
      alert(error?.data?.message || 'Failed to save. Please try again.');
    }
  };

  const handleEdit = (value: any) => {
    setEditingValue(value);
    setFormData({
      title: value.content.title || '',
      description: value.content.description || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this value?')) {
      try {
        await deleteContent(id).unwrap();
      } catch (error: any) {
        console.error('Failed to delete value:', error);
        alert('Failed to delete. Please try again.');
      }
    }
  };

  const resetForm = () => {
    setFormData({ title: '', description: '' });
    setEditingValue(null);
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
            <CardTitle>Company Values</CardTitle>
            <CardDescription>Manage the core values displayed on the careers page</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Value
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingValue ? 'Edit Value' : 'Add New Value'}</DialogTitle>
                <DialogDescription>
                  Add or edit a company value that will be displayed on the careers page.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="value-title">Title</Label>
                  <Input
                    id="value-title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Innovation"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="value-description">Description</Label>
                  <Textarea
                    id="value-description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe this value..."
                    rows={3}
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  {editingValue ? 'Update Value' : 'Add Value'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {values.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No values added yet. Click "Add Value" to create one.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {values.map((value) => (
              <Card key={value._id} className="relative">
                <CardHeader>
                  <CardTitle className="text-lg">{value.content.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{value.content.description}</p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(value)}
                    >
                      <Pencil className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(value._id)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
