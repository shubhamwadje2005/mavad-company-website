'use client';

import AdminLayout from '@/components/admin/AdminLayout';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
// import AdminLayout from '@/components/layout/AdminLayout';
// import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle, XCircle, Info, AlertCircle } from 'lucide-react';

export default function ServicesGuidePage() {
  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight">📖 Services Admin Guide</h1>
            <p className="text-muted-foreground mt-2">
              Complete guide to managing services from the admin panel
            </p>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="tabs" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="tabs">7 Tabs Explained</TabsTrigger>
              <TabsTrigger value="testing">How to Test</TabsTrigger>
              <TabsTrigger value="reference">Quick Reference</TabsTrigger>
              <TabsTrigger value="tips">Pro Tips</TabsTrigger>
            </TabsList>

            {/* Tab 1: 7 Tabs Explained */}
            <TabsContent value="tabs" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>🎯 What You Can Edit</CardTitle>
                  <CardDescription>
                    EVERYTHING on every service page is editable from the admin panel!
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Tab 1: BASIC */}
              <Card>
                <CardHeader>
                  <CardTitle>1️⃣ BASIC Tab</CardTitle>
                  <CardDescription>Main service information and full HTML content</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Fields:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                          <div>
                            <strong>Title*</strong> - Main service title
                            <p className="text-sm text-muted-foreground">Example: "Business Consulting"</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                          <div>
                            <strong>Slug*</strong> - URL path (no spaces)
                            <p className="text-sm text-muted-foreground">Example: "business-consulting"</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                          <div>
                            <strong>Description*</strong> - Main description
                            <p className="text-sm text-muted-foreground">Appears on public page</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                          <div>
                            <strong>Icon</strong> - Emoji for service
                            <p className="text-sm text-muted-foreground">Example: 💼</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                          <div>
                            <strong>Color Class</strong> - Tailwind gradients
                            <p className="text-sm text-muted-foreground">Example: "from-blue-500 to-indigo-600"</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Appears on Public Page as:</h4>
                      <ul className="space-y-2">
                        <li>→ Hero title</li>
                        <li>→ Main description section</li>
                        <li>→ Service icon</li>
                        <li>→ Card image on listing</li>
                      </ul>
                      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                        <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">Full Content Field</p>
                        <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                          Add HTML for: Industries, Success Stories, Testimonials, Case Studies
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tab 2: HERO */}
              <Card>
                <CardHeader>
                  <CardTitle>2️⃣ HERO Tab</CardTitle>
                  <CardDescription>The hero section at the top of each service page</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Fields:</h4>
                      <ul className="space-y-2">
                        <li>• Hero Title</li>
                        <li>• Hero Subtitle</li>
                        <li>• Hero Description</li>
                        <li>• Hero Image URL</li>
                        <li>• CTA Text (button)</li>
                        <li>• CTA Link (button URL)</li>
                      </ul>
                    </div>
                    <div className="border rounded-lg p-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                      <div className="text-4xl mb-2">💼</div>
                      <h3 className="text-2xl font-bold">Business Consulting</h3>
                      <p className="text-sm opacity-90">Strategic Business Consulting</p>
                      <p className="text-sm mt-2 opacity-80">Transform your business...</p>
                      <button className="mt-4 bg-white text-blue-600 px-4 py-2 rounded-lg text-sm font-semibold">
                        Schedule Consultation
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tab 3: FEATURES */}
              <Card>
                <CardHeader>
                  <CardTitle>3️⃣ FEATURES Tab</CardTitle>
                  <CardDescription>Lists and media content (add/remove interface)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">What You Can Add:</h4>
                      <ul className="space-y-3">
                        <li>
                          <strong>Features</strong>
                          <p className="text-sm text-muted-foreground">✓ Strategic Planning & Analysis</p>
                        </li>
                        <li>
                          <strong>Benefits</strong>
                          <p className="text-sm text-muted-foreground">✓ Increased efficiency by 30-40%</p>
                        </li>
                        <li>
                          <strong>Technologies</strong>
                          <p className="text-sm text-muted-foreground">[SAP] [Salesforce] [Microsoft]</p>
                        </li>
                        <li>
                          <strong>Gallery Images</strong>
                          <p className="text-sm text-muted-foreground">Image grid on public page</p>
                        </li>
                      </ul>
                    </div>
                    <div className="border rounded-lg p-4">
                      <p className="text-sm font-semibold mb-2">How to Use:</p>
                      <ol className="text-sm space-y-2">
                        <li>1. Type feature/benefit/tech name</li>
                        <li>2. Click "Add" button</li>
                        <li>3. See badge appear</li>
                        <li>4. Remove by clicking × on badge</li>
                      </ol>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tab 4: PROCESS */}
              <Card>
                <CardHeader>
                  <CardTitle>4️⃣ PROCESS Tab</CardTitle>
                  <CardDescription>Process steps and "Why Choose Us" sections (JSON editor)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Process Steps (4 steps timeline):</h4>
                      <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg text-xs overflow-x-auto">
                        {`[
  {
    "step": "01",
    "title": "Assessment & Analysis",
    "description": "Comprehensive evaluation...",
    "icon": "🔍"
  },
  {
    "step": "02",
    "title": "Strategy Development",
    "description": "Create customized strategies...",
    "icon": "📊"
  }
]`}
                      </pre>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Why Choose Us (4 cards):</h4>
                      <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg text-xs overflow-x-auto">
                        {`[
  {
    "title": "Expert Insights",
    "description": "Deep industry knowledge...",
    "icon": "💡"
  }
]`}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tab 5: SECTIONS */}
              <Card>
                <CardHeader>
                  <CardTitle>5️⃣ SECTIONS Tab</CardTitle>
                  <CardDescription>Service subsection cards - THE MOST IMPORTANT SECTION!</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                      <p className="text-sm font-semibold text-yellow-700 dark:text-yellow-300 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        This controls the main service offerings visible on each page!
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">JSON Format (4 cards):</h4>
                      <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg text-xs overflow-x-auto">
                        {`[
  {
    "title": "Strategic Planning",
    "description": "Develop comprehensive strategies...",
    "icon": "🎯",
    "image": "https://...",
    "features": [
      "Market Analysis",
      "Competitive Research",
      "SWOT Analysis"
    ]
  }
]`}
                      </pre>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="border rounded-lg p-4">
                        <div className="text-2xl mb-2">🎯</div>
                        <h4 className="font-semibold">Strategic Planning</h4>
                        <p className="text-sm text-muted-foreground mt-1">Develop comprehensive...</p>
                        <ul className="text-sm mt-2 space-y-1">
                          <li className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3 text-green-500" /> Market Analysis
                          </li>
                          <li className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3 text-green-500" /> Competitive Research
                          </li>
                        </ul>
                      </div>
                      <div className="border rounded-lg p-4">
                        <div className="text-2xl mb-2">⚙️</div>
                        <h4 className="font-semibold">Business Optimization</h4>
                        <p className="text-sm text-muted-foreground mt-1">Streamline operations...</p>
                        <ul className="text-sm mt-2 space-y-1">
                          <li className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3 text-green-500" /> Process Improvement
                          </li>
                          <li className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3 text-green-500" /> Cost Reduction
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tab 6: CTA/FAQ */}
              <Card>
                <CardHeader>
                  <CardTitle>6️⃣ CTA/FAQ Tab</CardTitle>
                  <CardDescription>Bottom CTA section and FAQs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">CTA Section (Form Fields):</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• CTA Title: "Ready to Transform Your Business?"</li>
                        <li>• CTA Description: "Let's discuss your challenges..."</li>
                        <li>• Primary Button Text: "Get Free Consultation"</li>
                        <li>• Primary Button Link: "/contact"</li>
                        <li>• Secondary Button Text: "View Case Studies"</li>
                        <li>• Secondary Button Link: "/recent-work"</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">FAQs (JSON - Accordion):</h4>
                      <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg text-xs overflow-x-auto">
                        {`[
  {
    "question": "What industries do you serve?",
    "answer": "We serve clients across various industries..."
  }
]`}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tab 7: SEO */}
              <Card>
                <CardHeader>
                  <CardTitle>7️⃣ SEO Tab</CardTitle>
                  <CardDescription>Search engine optimization metadata</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li>
                      <strong>SEO Title</strong> - Browser tab & search results
                      <p className="text-sm text-muted-foreground">Example: "Business Consulting Services - MVAD"</p>
                    </li>
                    <li>
                      <strong>SEO Description</strong> - Search result description
                      <p className="text-sm text-muted-foreground">Appears in Google search results</p>
                    </li>
                    <li>
                      <strong>SEO Keywords</strong> - Add/remove keywords
                      <p className="text-sm text-muted-foreground">Example: business consulting, strategy</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 2: How to Test */}
            <TabsContent value="testing" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>✅ Testing Checklist</CardTitle>
                  <CardDescription>Follow these steps to verify everything works</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold">Step 1: Check Admin Panel</h4>
                    <p className="text-sm">Open: <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">http://localhost:3000/admin/services</code></p>
                    <ul className="text-sm space-y-1 ml-4">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> See 6 service cards
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> Each has Edit/Delete buttons
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> "Add Service" button visible
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Step 2: Check Public Listing</h4>
                    <p className="text-sm">Open: <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">http://localhost:3000/services</code></p>
                    <ul className="text-sm space-y-1 ml-4">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> All 6 services visible
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> Images load correctly
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> "Learn More" buttons work
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Step 3: Test Editing</h4>
                    <ol className="text-sm space-y-2 ml-4">
                      <li>1. Click "Edit" on Business Consulting</li>
                      <li>2. Go to "Hero" tab</li>
                      <li>3. Change "Hero Subtitle" to "TEST"</li>
                      <li>4. Click "Update"</li>
                      <li>5. Open: <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded text-xs">http://localhost:3000/services/business-consulting</code></li>
                      <li>6. Verify subtitle changed to "TEST"</li>
                      <li>7. Change it back</li>
                    </ol>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Step 4: Test Adding Service</h4>
                    <ol className="text-sm space-y-2 ml-4">
                      <li>1. Click "Add Service" button</li>
                      <li>2. Fill basic info (Title, Slug, Description)</li>
                      <li>3. Click "Create"</li>
                      <li>4. New service appears in admin panel</li>
                      <li>5. Open public page to verify</li>
                    </ol>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Step 5: Test Deleting Service</h4>
                    <ol className="text-sm space-y-2 ml-4">
                      <li>1. Find your test service</li>
                      <li>2. Click "Delete" button</li>
                      <li>3. Confirm deletion</li>
                      <li>4. Service disappears from admin</li>
                      <li>5. Public page shows "Not Found"</li>
                    </ol>
                  </div>
                </CardContent>
              </Card>

              {/* Troubleshooting */}
              <Card>
                <CardHeader>
                  <CardTitle>🐛 Troubleshooting</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Problem: Admin panel shows "No services found"
                    </h4>
                    <p className="text-sm mt-2 font-semibold">Solution:</p>
                    <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-lg text-xs mt-2">
                      cd server
                      npm run seed:services
                    </pre>
                  </div>

                  <div>
                    <h4 className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Problem: Changes don't appear on public page
                    </h4>
                    <p className="text-sm mt-2 font-semibold">Solution:</p>
                    <ul className="text-sm mt-2 space-y-1 ml-4">
                      <li>• Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)</li>
                      <li>• Try incognito/private window</li>
                      <li>• Clear browser cache</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Problem: Backend not running
                    </h4>
                    <p className="text-sm mt-2 font-semibold">Solution:</p>
                    <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-lg text-xs mt-2">
                      cd server
                      npm run dev
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 3: Quick Reference */}
            <TabsContent value="reference" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>📝 Quick Reference: What Goes Where</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Public Page Element</th>
                          <th className="text-left p-2">Admin Tab</th>
                          <th className="text-left p-2">Field/Section</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-2">Page Title</td>
                          <td className="p-2">Tab 1 (Basic)</td>
                          <td className="p-2">Title</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Hero Section</td>
                          <td className="p-2">Tab 2 (Hero)</td>
                          <td className="p-2">All fields</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Strategic Planning card</td>
                          <td className="p-2">Tab 5 (Sections)</td>
                          <td className="p-2">Sections JSON (item 1)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Business Optimization card</td>
                          <td className="p-2">Tab 5 (Sections)</td>
                          <td className="p-2">Sections JSON (item 2)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Features checklist</td>
                          <td className="p-2">Tab 3 (Features)</td>
                          <td className="p-2">Features (add/remove)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Technology badges</td>
                          <td className="p-2">Tab 3 (Features)</td>
                          <td className="p-2">Technologies (add/remove)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Process 4 steps</td>
                          <td className="p-2">Tab 4 (Process)</td>
                          <td className="p-2">Process Steps JSON</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Why Choose Us</td>
                          <td className="p-2">Tab 4 (Process)</td>
                          <td className="p-2">Why Choose Us JSON</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Industries list</td>
                          <td className="p-2">Tab 1 (Basic)</td>
                          <td className="p-2">Full Content (HTML)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Success Stories</td>
                          <td className="p-2">Tab 1 (Basic)</td>
                          <td className="p-2">Full Content (HTML)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Testimonials</td>
                          <td className="p-2">Tab 1 (Basic)</td>
                          <td className="p-2">Full Content (HTML)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Gallery images</td>
                          <td className="p-2">Tab 3 (Features)</td>
                          <td className="p-2">Gallery (add/remove)</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">FAQs accordion</td>
                          <td className="p-2">Tab 6 (CTA/FAQ)</td>
                          <td className="p-2">FAQs JSON</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-2">Bottom CTA</td>
                          <td className="p-2">Tab 6 (CTA/FAQ)</td>
                          <td className="p-2">CTA Section fields</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Important URLs */}
              <Card>
                <CardHeader>
                  <CardTitle>📝 Important URLs</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Admin:</h4>
                      <ul className="text-sm space-y-1">
                        <li>• <code className="text-xs bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">http://localhost:3000/admin/services</code></li>
                        <li>• <code className="text-xs bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">http://localhost:3000/admin/login</code></li>
                        <li>• <code className="text-xs bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">http://localhost:3000/admin/dashboard</code></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Public:</h4>
                      <ul className="text-sm space-y-1">
                        <li>• <code className="text-xs bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">http://localhost:3000/services</code></li>
                        <li>• <code className="text-xs bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">http://localhost:3000/services/business-consulting</code></li>
                        <li>• <code className="text-xs bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">http://localhost:3000/services/construction</code></li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 4: Pro Tips */}
            <TabsContent value="tips" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>💡 Pro Tips</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <h4 className="font-semibold text-blue-700 dark:text-blue-300 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Tip 1: Use JSON Validators
                    </h4>
                    <p className="text-sm text-blue-600 dark:text-blue-400 mt-2">
                      When editing JSON fields (Tabs 4, 5, 6), copy your JSON and paste into https://jsonlint.com/ to validate before saving. This prevents syntax errors.
                    </p>
                  </div>

                  <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                    <h4 className="font-semibold text-green-700 dark:text-green-300 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Tip 2: Preview Before Publishing
                    </h4>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                      Make changes → Click "Update" → Open public page in new tab → Check how it looks → Edit again if needed
                    </p>
                  </div>

                  <div className="p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                    <h4 className="font-semibold text-yellow-700 dark:text-yellow-300 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Tip 3: Keep Backups
                    </h4>
                    <p className="text-sm text-yellow-600 dark:text-yellow-400 mt-2">
                      Before making big changes, copy all JSON from tabs 4, 5, 6 and paste into a text file as backup.
                    </p>
                  </div>

                  <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                    <h4 className="font-semibold text-purple-700 dark:text-purple-300 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Tip 4: Use Similar Structure
                    </h4>
                    <p className="text-sm text-purple-600 dark:text-purple-400 mt-2">
                      All services follow same structure: 4 service subsection cards, 4 process steps, 4 why choose items. Keep this consistency for professional look.
                    </p>
                  </div>

                  <div className="p-4 bg-pink-50 dark:bg-pink-950 rounded-lg">
                    <h4 className="font-semibold text-pink-700 dark:text-pink-300 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Tip 5: Test on Mobile
                    </h4>
                    <p className="text-sm text-pink-600 dark:text-pink-400 mt-2">
                      After editing, open public page → Open browser dev tools (F12) → Click mobile view icon → Check how it looks on mobile
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Common Mistakes */}
              <Card>
                <CardHeader>
                  <CardTitle>❌ Common Mistakes to Avoid</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Mistake 1: Invalid JSON
                    </h4>
                    <div className="mt-2 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-semibold text-red-600">❌ Wrong (missing comma)</p>
                        <pre className="bg-red-50 dark:bg-red-950 p-2 rounded text-xs mt-1">
                          {`[
  {"title": "Test"}
  {"title": "Test2"}
]`}
                        </pre>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-green-600">✅ Correct</p>
                        <pre className="bg-green-50 dark:bg-green-950 p-2 rounded text-xs mt-1">
                          {`[
  {"title": "Test"},
  {"title": "Test2"}
]`}
                        </pre>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Mistake 2: Broken Image URLs
                    </h4>
                    <div className="mt-2">
                      <p className="text-sm">❌ Wrong: <code className="text-xs">images/photo.jpg</code> (relative path)</p>
                      <p className="text-sm">✅ Correct: <code className="text-xs">https://example.com/photo.jpg</code> (full URL)</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Mistake 3: Slug with Spaces
                    </h4>
                    <div className="mt-2">
                      <p className="text-sm">❌ Wrong: <code className="text-xs">business consulting</code> (has space)</p>
                      <p className="text-sm">✅ Correct: <code className="text-xs">business-consulting</code> (use hyphens)</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Mistake 4: Wrong Color Class
                    </h4>
                    <div className="mt-2">
                      <p className="text-sm">❌ Wrong: <code className="text-xs">blue-500</code> or <code className="text-xs">gradient-blue</code></p>
                      <p className="text-sm">✅ Correct: <code className="text-xs">from-blue-500 to-indigo-600</code></p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
