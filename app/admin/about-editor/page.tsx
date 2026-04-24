'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  useGetAllContentQuery,
  useCreateContentMutation,
  useUpdateContentMutation,
  useDeleteContentMutation,
} from '@/lib/redux/services/contentApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Trash2, Save, Eye } from 'lucide-react';

const SECTIONS = [
  { id: 'hero', name: 'Hero Section', color: 'bg-blue-100 text-blue-800' },
  { id: 'story', name: 'Our Story', color: 'bg-purple-100 text-purple-800' },
  { id: 'mission', name: 'Mission', color: 'bg-green-100 text-green-800' },
  { id: 'vision', name: 'Vision', color: 'bg-teal-100 text-teal-800' },
  { id: 'values', name: 'Values', color: 'bg-orange-100 text-orange-800' },
  { id: 'timeline', name: 'Journey', color: 'bg-pink-100 text-pink-800' },
  { id: 'team', name: 'Team', color: 'bg-indigo-100 text-indigo-800' },
  { id: 'achievements', name: 'Recognition', color: 'bg-yellow-100 text-yellow-800' },
  { id: 'cta', name: 'Call to Action', color: 'bg-red-100 text-red-800' },
];

export default function AboutEditorPage() {
  const [selectedSection, setSelectedSection] = useState('hero');
  const { data, isLoading, refetch } = useGetAllContentQuery({ pageName: 'about' });
  const [createContent] = useCreateContentMutation();
  const [updateContent] = useUpdateContentMutation();
  const [deleteContent] = useDeleteContentMutation();

  const contentList = data?.data?.data || [];

  // State for all sections
  const [heroData, setHeroData] = useState({
    badge: 'About MVAD',
    heading: 'Transforming Ideas Into Reality',
    description: 'Since 2020, MVAD has been at the forefront of delivering comprehensive business solutions.',
  });

  const [storyData, setStoryData] = useState({
    badge: 'Our Story',
    title: 'From Idea to Completion - That\'s Our Promise',
    paragraph1: '',
    paragraph2: '',
    paragraph3: '',
    imageUrl: 'https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    button1Text: 'Explore Our Services',
    button1Link: '/services',
    button2Text: 'Work With Us',
    button2Link: '/contact',
  });

  const [missionData, setMissionData] = useState({
    icon: 'Target',
    title: 'Our Mission',
    description: '',
  });

  const [visionData, setVisionData] = useState({
    icon: 'Eye',
    title: 'Our Vision',
    description: '',
  });

  const [valuesData, setValuesData] = useState({
    badge: 'Our Values',
    heading: 'What Drives Us Forward',
    description: 'Our core values shape every decision we make and every solution we deliver.',
    items: [
      { icon: 'Target', title: 'Excellence', description: '' },
      { icon: 'Heart', title: 'Integrity', description: '' },
      { icon: 'Users', title: 'Collaboration', description: '' },
      { icon: 'TrendingUp', title: 'Innovation', description: '' },
    ],
  });

  const [timelineData, setTimelineData] = useState({
    badge: 'Our Journey',
    heading: 'Milestones & Achievements',
    description: 'A look at our growth and key milestones that have shaped MVAD into what we are today.',
    items: [
      { year: '2014', title: 'Company Founded', description: '' },
    ],
  });

  const [teamData, setTeamData] = useState({
    badge: 'Our Team',
    heading: 'Meet the People Behind MVAD',
    description: 'Our diverse team of experts brings together years of experience and passion for excellence.',
    items: [
      { name: '', position: '', image: '', bio: '' },
    ],
  });

  const [achievementsData, setAchievementsData] = useState({
    badge: 'Recognition',
    heading: 'Awards & Certifications',
    description: 'We\'re proud to be recognized for our commitment to excellence and innovation.',
    items: [''],
  });

  const [ctaData, setCtaData] = useState({
    heading: 'Ready to Work With Us?',
    description: 'Join hundreds of satisfied clients who have trusted MVAD to bring their ideas to life.',
    button1Text: 'Get Started Today',
    button1Link: '/contact',
    button2Text: 'View Our Work',
    button2Link: '/recent-work',
  });

  // Load existing content
  useEffect(() => {
    if (contentList.length > 0) {
      contentList.forEach((content: any) => {
        const sectionName = content.sectionName.toLowerCase();
        if (sectionName === 'hero') {
          setHeroData(content.content);
        } else if (sectionName === 'story') {
          setStoryData(content.content);
        } else if (sectionName === 'mission') {
          setMissionData(content.content);
        } else if (sectionName === 'vision') {
          setVisionData(content.content);
        } else if (sectionName === 'values') {
          setValuesData(content.content);
        } else if (sectionName === 'timeline' || sectionName === 'journey') {
          setTimelineData(content.content);
        } else if (sectionName === 'team') {
          setTeamData(content.content);
        } else if (sectionName === 'achievements' || sectionName === 'recognition') {
          setAchievementsData(content.content);
        } else if (sectionName === 'cta') {
          setCtaData(content.content);
        }
      });
    }
  }, [contentList]);

  const handleSave = async (sectionName: string, contentData: any) => {
    const existingContent = contentList.find(
      (c: any) => c.sectionName.toLowerCase() === sectionName.toLowerCase()
    );

    try {
      if (existingContent) {
        await updateContent({
          id: existingContent._id,
          data: {
            content: contentData,
            isActive: true,
          },
        }).unwrap();
        alert(`${sectionName} section updated successfully!`);
      } else {
        await createContent({
          pageName: 'about',
          sectionName,
          contentType: 'json',
          content: contentData,
          isActive: true,
          order: SECTIONS.findIndex(s => s.id === sectionName.toLowerCase()) + 1,
        }).unwrap();
        alert(`${sectionName} section created successfully!`);
      }
      refetch();
    } catch (error) {
      console.error('Failed to save section:', error);
      alert('Failed to save section. Please try again.');
    }
  };

  const handleDelete = async (sectionName: string) => {
    const existingContent = contentList.find(
      (c: any) => c.sectionName.toLowerCase() === sectionName.toLowerCase()
    );

    if (!existingContent) {
      alert('Section not found in database.');
      return;
    }

    if (confirm(`Are you sure you want to delete the ${sectionName} section?`)) {
      try {
        await deleteContent(existingContent._id).unwrap();
        alert(`${sectionName} section deleted successfully!`);
        refetch();
      } catch (error) {
        console.error('Failed to delete section:', error);
        alert('Failed to delete section. Please try again.');
      }
    }
  };

  const renderSectionEditor = () => {
    switch (selectedSection) {
      case 'hero':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Hero Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Badge Text</Label>
                <Input
                  value={heroData.badge}
                  onChange={(e) => setHeroData({ ...heroData, badge: e.target.value })}
                  placeholder="e.g., About MVAD"
                />
              </div>
              <div>
                <Label>Heading</Label>
                <Input
                  value={heroData.heading}
                  onChange={(e) => setHeroData({ ...heroData, heading: e.target.value })}
                  placeholder="Main heading"
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={heroData.description}
                  onChange={(e) => setHeroData({ ...heroData, description: e.target.value })}
                  placeholder="Hero description"
                  rows={4}
                />
              </div>
              <div className="flex gap-3">
                <Button onClick={() => handleSave('hero', heroData)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Hero Section
                </Button>
                <Button variant="destructive" onClick={() => handleDelete('hero')}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Section
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 'story':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Our Story Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Badge Text</Label>
                <Input
                  value={storyData.badge}
                  onChange={(e) => setStoryData({ ...storyData, badge: e.target.value })}
                  placeholder="e.g., Our Story"
                />
              </div>
              <div>
                <Label>Title</Label>
                <Input
                  value={storyData.title}
                  onChange={(e) => setStoryData({ ...storyData, title: e.target.value })}
                  placeholder="Section title"
                />
              </div>
              <div>
                <Label>Paragraph 1</Label>
                <Textarea
                  value={storyData.paragraph1}
                  onChange={(e) => setStoryData({ ...storyData, paragraph1: e.target.value })}
                  rows={3}
                />
              </div>
              <div>
                <Label>Paragraph 2</Label>
                <Textarea
                  value={storyData.paragraph2}
                  onChange={(e) => setStoryData({ ...storyData, paragraph2: e.target.value })}
                  rows={3}
                />
              </div>
              <div>
                <Label>Paragraph 3</Label>
                <Textarea
                  value={storyData.paragraph3}
                  onChange={(e) => setStoryData({ ...storyData, paragraph3: e.target.value })}
                  rows={3}
                />
              </div>
              <div>
                <Label>Image URL</Label>
                <Input
                  value={storyData.imageUrl}
                  onChange={(e) => setStoryData({ ...storyData, imageUrl: e.target.value })}
                  placeholder="Image URL"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Button 1 Text</Label>
                  <Input
                    value={storyData.button1Text}
                    onChange={(e) => setStoryData({ ...storyData, button1Text: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Button 1 Link</Label>
                  <Input
                    value={storyData.button1Link}
                    onChange={(e) => setStoryData({ ...storyData, button1Link: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Button 2 Text</Label>
                  <Input
                    value={storyData.button2Text}
                    onChange={(e) => setStoryData({ ...storyData, button2Text: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Button 2 Link</Label>
                  <Input
                    value={storyData.button2Link}
                    onChange={(e) => setStoryData({ ...storyData, button2Link: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <Button onClick={() => handleSave('story', storyData)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Story Section
                </Button>
                <Button variant="destructive" onClick={() => handleDelete('story')}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Section
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 'mission':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Mission Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Icon Name</Label>
                <Input
                  value={missionData.icon}
                  onChange={(e) => setMissionData({ ...missionData, icon: e.target.value })}
                  placeholder="e.g., Target, Eye, Users"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Available icons: Target, Eye, Heart, Users, TrendingUp, Award
                </p>
              </div>
              <div>
                <Label>Title</Label>
                <Input
                  value={missionData.title}
                  onChange={(e) => setMissionData({ ...missionData, title: e.target.value })}
                  placeholder="Our Mission"
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={missionData.description}
                  onChange={(e) => setMissionData({ ...missionData, description: e.target.value })}
                  rows={5}
                />
              </div>
              <div className="flex gap-3">
                <Button onClick={() => handleSave('mission', missionData)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Mission
                </Button>
                <Button variant="destructive" onClick={() => handleDelete('mission')}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Section
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 'vision':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Vision Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Icon Name</Label>
                <Input
                  value={visionData.icon}
                  onChange={(e) => setVisionData({ ...visionData, icon: e.target.value })}
                  placeholder="e.g., Target, Eye, Users"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Available icons: Target, Eye, Heart, Users, TrendingUp, Award
                </p>
              </div>
              <div>
                <Label>Title</Label>
                <Input
                  value={visionData.title}
                  onChange={(e) => setVisionData({ ...visionData, title: e.target.value })}
                  placeholder="Our Vision"
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={visionData.description}
                  onChange={(e) => setVisionData({ ...visionData, description: e.target.value })}
                  rows={5}
                />
              </div>
              <div className="flex gap-3">
                <Button onClick={() => handleSave('vision', visionData)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Vision
                </Button>
                <Button variant="destructive" onClick={() => handleDelete('vision')}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Section
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 'values':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Values Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label>Badge Text</Label>
                  <Input
                    value={valuesData.badge}
                    onChange={(e) => setValuesData({ ...valuesData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Heading</Label>
                  <Input
                    value={valuesData.heading}
                    onChange={(e) => setValuesData({ ...valuesData, heading: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={valuesData.description}
                    onChange={(e) => setValuesData({ ...valuesData, description: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label>Values</Label>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setValuesData({
                        ...valuesData,
                        items: [...valuesData.items, { icon: 'Target', title: '', description: '' }],
                      })
                    }
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Value
                  </Button>
                </div>

                {valuesData.items.map((value, index) => (
                  <Card key={index} className="p-4 bg-gray-50">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Badge>Value {index + 1}</Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            setValuesData({
                              ...valuesData,
                              items: valuesData.items.filter((_, i) => i !== index),
                            })
                          }
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label>Icon</Label>
                          <Input
                            value={value.icon}
                            onChange={(e) => {
                              const newItems = [...valuesData.items];
                              newItems[index].icon = e.target.value;
                              setValuesData({ ...valuesData, items: newItems });
                            }}
                            placeholder="Target, Heart, Users..."
                          />
                        </div>
                        <div>
                          <Label>Title</Label>
                          <Input
                            value={value.title}
                            onChange={(e) => {
                              const newItems = [...valuesData.items];
                              newItems[index].title = e.target.value;
                              setValuesData({ ...valuesData, items: newItems });
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={value.description}
                          onChange={(e) => {
                            const newItems = [...valuesData.items];
                            newItems[index].description = e.target.value;
                            setValuesData({ ...valuesData, items: newItems });
                          }}
                          rows={2}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="flex gap-3">
                <Button onClick={() => handleSave('values', valuesData)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Values Section
                </Button>
                <Button variant="destructive" onClick={() => handleDelete('values')}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Section
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 'timeline':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Journey/Timeline Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label>Badge Text</Label>
                  <Input
                    value={timelineData.badge}
                    onChange={(e) => setTimelineData({ ...timelineData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Heading</Label>
                  <Input
                    value={timelineData.heading}
                    onChange={(e) => setTimelineData({ ...timelineData, heading: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={timelineData.description}
                    onChange={(e) => setTimelineData({ ...timelineData, description: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label>Timeline Items</Label>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setTimelineData({
                        ...timelineData,
                        items: [...timelineData.items, { year: '', title: '', description: '' }],
                      })
                    }
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Milestone
                  </Button>
                </div>

                {timelineData.items.map((item, index) => (
                  <Card key={index} className="p-4 bg-gray-50">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Badge>Milestone {index + 1}</Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            setTimelineData({
                              ...timelineData,
                              items: timelineData.items.filter((_, i) => i !== index),
                            })
                          }
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label>Year</Label>
                          <Input
                            value={item.year}
                            onChange={(e) => {
                              const newItems = [...timelineData.items];
                              newItems[index].year = e.target.value;
                              setTimelineData({ ...timelineData, items: newItems });
                            }}
                            placeholder="2024"
                          />
                        </div>
                        <div>
                          <Label>Title</Label>
                          <Input
                            value={item.title}
                            onChange={(e) => {
                              const newItems = [...timelineData.items];
                              newItems[index].title = e.target.value;
                              setTimelineData({ ...timelineData, items: newItems });
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={item.description}
                          onChange={(e) => {
                            const newItems = [...timelineData.items];
                            newItems[index].description = e.target.value;
                            setTimelineData({ ...timelineData, items: newItems });
                          }}
                          rows={2}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="flex gap-3">
                <Button onClick={() => handleSave('timeline', timelineData)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Timeline Section
                </Button>
                <Button variant="destructive" onClick={() => handleDelete('timeline')}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Section
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 'team':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Team Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label>Badge Text</Label>
                  <Input
                    value={teamData.badge}
                    onChange={(e) => setTeamData({ ...teamData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Heading</Label>
                  <Input
                    value={teamData.heading}
                    onChange={(e) => setTeamData({ ...teamData, heading: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={teamData.description}
                    onChange={(e) => setTeamData({ ...teamData, description: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label>Team Members</Label>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setTeamData({
                        ...teamData,
                        items: [...teamData.items, { name: '', position: '', image: '', bio: '' }],
                      })
                    }
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Member
                  </Button>
                </div>

                {teamData.items.map((member, index) => (
                  <Card key={index} className="p-4 bg-gray-50">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Badge>Member {index + 1}</Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            setTeamData({
                              ...teamData,
                              items: teamData.items.filter((_, i) => i !== index),
                            })
                          }
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label>Name</Label>
                          <Input
                            value={member.name}
                            onChange={(e) => {
                              const newItems = [...teamData.items];
                              newItems[index].name = e.target.value;
                              setTeamData({ ...teamData, items: newItems });
                            }}
                          />
                        </div>
                        <div>
                          <Label>Position</Label>
                          <Input
                            value={member.position}
                            onChange={(e) => {
                              const newItems = [...teamData.items];
                              newItems[index].position = e.target.value;
                              setTeamData({ ...teamData, items: newItems });
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Image URL</Label>
                        <Input
                          value={member.image}
                          onChange={(e) => {
                            const newItems = [...teamData.items];
                            newItems[index].image = e.target.value;
                            setTeamData({ ...teamData, items: newItems });
                          }}
                          placeholder="https://..."
                        />
                      </div>
                      <div>
                        <Label>Bio</Label>
                        <Textarea
                          value={member.bio}
                          onChange={(e) => {
                            const newItems = [...teamData.items];
                            newItems[index].bio = e.target.value;
                            setTeamData({ ...teamData, items: newItems });
                          }}
                          rows={2}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="flex gap-3">
                <Button onClick={() => handleSave('team', teamData)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Team Section
                </Button>
                <Button variant="destructive" onClick={() => handleDelete('team')}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Section
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 'achievements':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Achievements/Recognition Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label>Badge Text</Label>
                  <Input
                    value={achievementsData.badge}
                    onChange={(e) => setAchievementsData({ ...achievementsData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Heading</Label>
                  <Input
                    value={achievementsData.heading}
                    onChange={(e) => setAchievementsData({ ...achievementsData, heading: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={achievementsData.description}
                    onChange={(e) => setAchievementsData({ ...achievementsData, description: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label>Achievement List</Label>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setAchievementsData({
                        ...achievementsData,
                        items: [...achievementsData.items, ''],
                      })
                    }
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Achievement
                  </Button>
                </div>

                {achievementsData.items.map((achievement, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={achievement}
                      onChange={(e) => {
                        const newItems = [...achievementsData.items];
                        newItems[index] = e.target.value;
                        setAchievementsData({ ...achievementsData, items: newItems });
                      }}
                      placeholder="Award or certification name"
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() =>
                        setAchievementsData({
                          ...achievementsData,
                          items: achievementsData.items.filter((_, i) => i !== index),
                        })
                      }
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <Button onClick={() => handleSave('achievements', achievementsData)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Achievements Section
                </Button>
                <Button variant="destructive" onClick={() => handleDelete('achievements')}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Section
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 'cta':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Call to Action Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Heading</Label>
                <Input
                  value={ctaData.heading}
                  onChange={(e) => setCtaData({ ...ctaData, heading: e.target.value })}
                  placeholder="Ready to Work With Us?"
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={ctaData.description}
                  onChange={(e) => setCtaData({ ...ctaData, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Button 1 Text</Label>
                  <Input
                    value={ctaData.button1Text}
                    onChange={(e) => setCtaData({ ...ctaData, button1Text: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Button 1 Link</Label>
                  <Input
                    value={ctaData.button1Link}
                    onChange={(e) => setCtaData({ ...ctaData, button1Link: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Button 2 Text</Label>
                  <Input
                    value={ctaData.button2Text}
                    onChange={(e) => setCtaData({ ...ctaData, button2Text: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Button 2 Link</Label>
                  <Input
                    value={ctaData.button2Link}
                    onChange={(e) => setCtaData({ ...ctaData, button2Link: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <Button onClick={() => handleSave('cta', ctaData)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save CTA Section
                </Button>
                <Button variant="destructive" onClick={() => handleDelete('cta')}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Section
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <ProtectedRoute>
        <AdminLayout>
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading content...</p>
          </div>
        </AdminLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">About Page Editor</h1>
              <p className="mt-2 text-gray-600">
                Click on a section chip to edit its content with simple forms
              </p>
            </div>
            <Button variant="outline" asChild>
              <a href="/about" target="_blank">
                <Eye className="mr-2 h-4 w-4" />
                Preview Page
              </a>
            </Button>
          </div>

          {/* Section Chips */}
          <div className="flex flex-wrap gap-3">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => setSelectedSection(section.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                  selectedSection === section.id
                    ? section.color + ' ring-2 ring-offset-2 ring-gray-400 shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {section.name}
              </button>
            ))}
          </div>

          {/* Section Editor */}
          <div>{renderSectionEditor()}</div>

          {/* Help Text */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="py-4">
              <p className="text-sm text-blue-800">
                💡 <strong>Tip:</strong> All changes are saved to the database. Remember to click
                "Save" after making changes to each section.
              </p>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
