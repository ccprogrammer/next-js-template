"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Navbar, NavbarBrand, NavbarItem } from "@/components/ui/navbar"
import { SearchBar } from "@/components/ui/search-bar"
import { Carousel } from "@/components/ui/carousel"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Radio } from "@/components/ui/radio"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Avatar } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Tooltip } from "@/components/ui/tooltip"
import { Modal, ModalHeader, ModalTitle, ModalDescription, ModalContent, ModalFooter, ModalClose } from "@/components/ui/modal"
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command"
import { CommandPalette } from "@/components/ui/command-palette"
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table"
import { Drawer, DrawerHeader, DrawerTitle, DrawerDescription, DrawerContent, DrawerFooter, DrawerClose } from "@/components/ui/drawer"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Pagination } from "@/components/ui/pagination"

export default function ComponentsDemo() {
  const [switchValue, setSwitchValue] = useState(false)
  const [checkboxValue, setCheckboxValue] = useState(false)
  const [radioValue, setRadioValue] = useState("option1")
  const [selectValue, setSelectValue] = useState("")
  const [progressValue, setProgressValue] = useState(65)
  const [textareaValue, setTextareaValue] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const carouselItems = [
    <div key={1} className="h-48 bg-gradient-to-br from-green-500 via-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold rounded-lg">
      <div className="text-center">
        <div className="text-3xl mb-2">🚀</div>
        <div>Modern UI Components</div>
      </div>
    </div>,
    <div key={2} className="h-48 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center text-white text-xl font-bold rounded-lg">
      <div className="text-center">
        <div className="text-3xl mb-2">✨</div>
        <div>Beautiful Design</div>
      </div>
    </div>,
    <div key={3} className="h-48 bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 flex items-center justify-center text-white text-xl font-bold rounded-lg">
      <div className="text-center">
        <div className="text-3xl mb-2">⚡</div>
        <div>Lightning Fast</div>
      </div>
    </div>,
  ]

  const selectOptions = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3", disabled: true },
    { value: "option4", label: "Option 4" },
  ]

  const tableData = [
    { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Inactive" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", status: "Active" },
  ]

  const commandPaletteItems = [
    {
      id: "calendar",
      label: "Calendar",
      description: "View and manage your calendar",
      icon: "📅",
      group: "Applications",
      onSelect: () => console.log("Calendar selected"),
    },
    {
      id: "search-emoji",
      label: "Search Emoji",
      description: "Find and insert emojis",
      icon: "😀",
      group: "Applications",
      onSelect: () => console.log("Search Emoji selected"),
    },
    {
      id: "calculator",
      label: "Calculator",
      description: "Perform calculations",
      icon: "🧮",
      group: "Applications",
      onSelect: () => console.log("Calculator selected"),
    },
    {
      id: "profile",
      label: "Profile",
      description: "View and edit your profile",
      icon: "👤",
      group: "Settings",
      onSelect: () => console.log("Profile selected"),
    },
    {
      id: "billing",
      label: "Billing",
      description: "Manage your subscription",
      icon: "💳",
      group: "Settings",
      onSelect: () => console.log("Billing selected"),
    },
    {
      id: "settings",
      label: "Settings",
      description: "Configure application settings",
      icon: "⚙️",
      group: "Settings",
      onSelect: () => console.log("Settings selected"),
    },
    {
      id: "theme-dark",
      label: "Dark Theme",
      description: "Switch to dark mode",
      icon: "🌙",
      group: "Appearance",
      onSelect: () => console.log("Dark theme selected"),
    },
    {
      id: "theme-light",
      label: "Light Theme",
      description: "Switch to light mode",
      icon: "☀️",
      group: "Appearance",
      onSelect: () => console.log("Light theme selected"),
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8 space-y-12">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-slide-in-top">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse-glow">
            UI Components Showcase
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto animate-slide-in-bottom">
            A comprehensive collection of modern, accessible, and beautifully designed UI components built with React and Tailwind CSS
          </p>
        </div>

        {/* Navigation Components */}
        <Card className="border-green-500/20 animate-slide-in-left">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-green-400">🧭</span>
              Navigation Components
            </CardTitle>
            <CardDescription>Navigation bars, breadcrumbs, and pagination controls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Navbar Demo */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold">Navbar</h4>
              <Navbar className="bg-gray-900 border border-gray-700 rounded-lg">
                <NavbarBrand>
                  <div className="text-xl font-bold text-green-400">Demo App</div>
                </NavbarBrand>
                <NavbarItem href="#" active>Home</NavbarItem>
                <NavbarItem href="#">Features</NavbarItem>
                <NavbarItem href="#">Pricing</NavbarItem>
                <NavbarItem href="#">About</NavbarItem>
                <Button variant="outline" size="sm">Get Started</Button>
              </Navbar>
            </div>

            {/* Breadcrumb Demo */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold">Breadcrumb</h4>
              <Breadcrumb>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Components</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Navigation</BreadcrumbPage>
                </BreadcrumbItem>
              </Breadcrumb>
            </div>

            {/* Pagination Demo */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold">Pagination</h4>
              <Pagination
                currentPage={currentPage}
                totalPages={10}
                onPageChange={setCurrentPage}
                showFirstLast={true}
                showPrevNext={true}
              />
            </div>
          </CardContent>
        </Card>

        {/* Search & Command Components */}
        <Card className="border-blue-500/20 animate-slide-in-right">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-blue-400">🔍</span>
              Search & Command
            </CardTitle>
            <CardDescription>Search bars, command palettes, and input components</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Search Bar Demo */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold">Search Bar</h4>
              <SearchBar 
                placeholder="Search for components..." 
                onSearch={(value) => console.log("Search:", value)}
              />
            </div>

            {/* Command Palette Demo */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold">Command Palette</h4>
              <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-400 mb-4">
                  Try typing "calc", "theme", or "settings" to see the search in action!
                </p>
                <CommandPalette
                  placeholder="Type a command or search..."
                  items={commandPaletteItems}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Interactive Components */}
        <Card className="border-purple-500/20 animate-slide-in-left">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-purple-400">🎯</span>
              Interactive Components
            </CardTitle>
            <CardDescription>Buttons, modals, drawers, and interactive elements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Buttons Demo */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Buttons</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h5 className="font-medium">Variants</h5>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="default">Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                    <Button variant="destructive">Destructive</Button>
                  </div>
                </div>
                <div className="space-y-4">
                  <h5 className="font-medium">Sizes</h5>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button size="sm">Small</Button>
                    <Button size="default">Default</Button>
                    <Button size="lg">Large</Button>
                    <Button size="icon">🚀</Button>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Modal & Drawer Demo */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Overlays</h4>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
                <Button variant="outline" onClick={() => setDrawerOpen(true)}>Open Drawer</Button>
              </div>
            </div>

            <Modal open={modalOpen} onOpenChange={setModalOpen}>
              <ModalHeader>
                <ModalTitle>Modal Example</ModalTitle>
                <ModalDescription>
                  This is a modal dialog example. You can close it by clicking the X button or pressing Escape.
                </ModalDescription>
                <ModalClose />
              </ModalHeader>
              <ModalContent>
                <p className="text-gray-400">
                  This modal demonstrates the modal component with header, content, and footer sections.
                  It includes proper keyboard navigation and focus management.
                </p>
              </ModalContent>
              <ModalFooter>
                <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button onClick={() => setModalOpen(false)}>Confirm</Button>
              </ModalFooter>
            </Modal>

            <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} side="right">
              <DrawerHeader>
                <DrawerTitle>Drawer Example</DrawerTitle>
                <DrawerDescription>
                  This is a drawer component that slides in from the right side.
                </DrawerDescription>
                <DrawerClose />
              </DrawerHeader>
              <DrawerContent>
                <div className="space-y-4">
                  <p className="text-gray-400">
                    Drawers are great for secondary actions, forms, or additional information
                    that doesn't need to be on the main page.
                  </p>
                  <div className="space-y-2">
                    <h5 className="font-medium">Features</h5>
                    <ul className="text-sm text-gray-400 space-y-1">
                      <li>• Slides in from any side</li>
                      <li>• Backdrop blur effect</li>
                      <li>• Keyboard navigation</li>
                      <li>• Responsive design</li>
                    </ul>
                  </div>
                </div>
              </DrawerContent>
              <DrawerFooter>
                <Button variant="outline" onClick={() => setDrawerOpen(false)}>Close</Button>
                <Button onClick={() => setDrawerOpen(false)}>Save Changes</Button>
              </DrawerFooter>
            </Drawer>
          </CardContent>
        </Card>

        {/* Form Components */}
        <Card className="border-yellow-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-yellow-400">📝</span>
              Form Components
            </CardTitle>
            <CardDescription>Input fields, selects, and form controls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Input placeholder="Basic input field" />
                <Input type="email" placeholder="Email input" />
                <Input type="password" placeholder="Password input" />
                <Select
                  label="Select an option"
                  placeholder="Choose..."
                  options={selectOptions}
                  value={selectValue}
                  onChange={(e) => setSelectValue(e.target.value)}
                />
              </div>
              <div className="space-y-4">
                <Textarea
                  label="Textarea"
                  placeholder="Enter your message here..."
                  value={textareaValue}
                  onChange={(e) => setTextareaValue(e.target.value)}
                  rows={4}
                />
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">File Input</label>
                  <Input type="file" />
                </div>
              </div>
            </div>

            <Separator />

            {/* Form Controls */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Form Controls</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h5 className="font-medium">Checkboxes</h5>
                  <div className="space-y-3">
                    <Checkbox
                      label="Accept terms and conditions"
                      checked={checkboxValue}
                      onChange={(e) => setCheckboxValue(e.target.checked)}
                    />
                    <Checkbox label="Subscribe to newsletter" />
                    <Checkbox label="Enable notifications" />
                  </div>
                </div>
                <div className="space-y-4">
                  <h5 className="font-medium">Radio Buttons</h5>
                  <div className="space-y-3">
                    <Radio
                      name="choice"
                      value="option1"
                      label="Option 1"
                      checked={radioValue === "option1"}
                      onChange={(e) => setRadioValue(e.target.value)}
                    />
                    <Radio
                      name="choice"
                      value="option2"
                      label="Option 2"
                      checked={radioValue === "option2"}
                      onChange={(e) => setRadioValue(e.target.value)}
                    />
                    <Radio
                      name="choice"
                      value="option3"
                      label="Option 3"
                      checked={radioValue === "option3"}
                      onChange={(e) => setRadioValue(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <h5 className="font-medium">Switches</h5>
                  <div className="space-y-3">
                    <Switch
                      label="Dark mode"
                      checked={switchValue}
                      onChange={(e) => setSwitchValue(e.target.checked)}
                    />
                    <Switch label="Notifications" />
                    <Switch label="Auto-save" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Checkboxes, Radios, and Switches */}
        <Card>
          <CardHeader>
            <CardTitle>Form Controls</CardTitle>
            <CardDescription>Checkboxes, radio buttons, and switches</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium">Checkboxes</h4>
                <div className="space-y-3">
                  <Checkbox
                    label="Accept terms and conditions"
                    checked={checkboxValue}
                    onChange={(e) => setCheckboxValue(e.target.checked)}
                  />
                  <Checkbox label="Subscribe to newsletter" />
                  <Checkbox label="Enable notifications" />
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-medium">Radio Buttons</h4>
                <div className="space-y-3">
                  <Radio
                    name="choice"
                    value="option1"
                    label="Option 1"
                    checked={radioValue === "option1"}
                    onChange={(e) => setRadioValue(e.target.value)}
                  />
                  <Radio
                    name="choice"
                    value="option2"
                    label="Option 2"
                    checked={radioValue === "option2"}
                    onChange={(e) => setRadioValue(e.target.value)}
                  />
                  <Radio
                    name="choice"
                    value="option3"
                    label="Option 3"
                    checked={radioValue === "option3"}
                    onChange={(e) => setRadioValue(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-medium">Switches</h4>
                <div className="space-y-3">
                  <Switch
                    label="Dark mode"
                    checked={switchValue}
                    onChange={(e) => setSwitchValue(e.target.checked)}
                  />
                  <Switch label="Notifications" />
                  <Switch label="Auto-save" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress and Badges */}
        <Card>
          <CardHeader>
            <CardTitle>Progress & Badges</CardTitle>
            <CardDescription>Progress bars and status badges</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium">Progress Bars</h4>
                <div className="space-y-3">
                  <Progress value={progressValue} showValue />
                  <Progress value={30} variant="success" showValue />
                  <Progress value={80} variant="warning" showValue />
                  <Progress value={45} variant="error" showValue />
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-medium">Badges</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="destructive">Error</Badge>
                  <Badge variant="info">Info</Badge>
                  <Badge variant="outline">Outline</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Alerts</CardTitle>
            <CardDescription>Notification and alert messages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert variant="default">
                <AlertTitle>Default Alert</AlertTitle>
                <AlertDescription>
                  This is a default alert message with some information.
                </AlertDescription>
              </Alert>
              <Alert variant="success">
                <AlertTitle>Success!</AlertTitle>
                <AlertDescription>
                  Your action was completed successfully.
                </AlertDescription>
              </Alert>
              <Alert variant="warning">
                <AlertTitle>Warning</AlertTitle>
                <AlertDescription>
                  Please review your input before proceeding.
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Something went wrong. Please try again.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* Avatars */}
        <Card>
          <CardHeader>
            <CardTitle>Avatars</CardTitle>
            <CardDescription>User profile images and placeholders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <h4 className="font-medium">Avatar Sizes</h4>
              <div className="flex items-center space-x-4">
                <Avatar size="sm" fallback="SM" />
                <Avatar size="md" fallback="MD" />
                <Avatar size="lg" fallback="LG" />
                <Avatar size="xl" fallback="XL" />
              </div>
              <h4 className="font-medium">Avatar Shapes</h4>
              <div className="flex items-center space-x-4">
                <Avatar shape="circle" fallback="C" />
                <Avatar shape="square" fallback="S" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Carousel */}
        <Card>
          <CardHeader>
            <CardTitle>Carousel</CardTitle>
            <CardDescription>Image/content carousel with navigation</CardDescription>
          </CardHeader>
          <CardContent>
            <Carousel
              children={carouselItems}
              autoPlay={true}
              interval={3000}
              showIndicators={true}
              showArrows={true}
            />
          </CardContent>
        </Card>

        {/* Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Tabs</CardTitle>
            <CardDescription>Tabbed content organization</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="tab1">
              <TabsList>
                <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                <TabsTrigger value="tab3">Tab 3</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1">
                <div className="p-4 bg-gray-900 rounded-md">
                  <h4 className="font-medium mb-2">Content for Tab 1</h4>
                  <p className="text-gray-400">This is the content for the first tab.</p>
                </div>
              </TabsContent>
              <TabsContent value="tab2">
                <div className="p-4 bg-gray-900 rounded-md">
                  <h4 className="font-medium mb-2">Content for Tab 2</h4>
                  <p className="text-gray-400">This is the content for the second tab.</p>
                </div>
              </TabsContent>
              <TabsContent value="tab3">
                <div className="p-4 bg-gray-900 rounded-md">
                  <h4 className="font-medium mb-2">Content for Tab 3</h4>
                  <p className="text-gray-400">This is the content for the third tab.</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Tooltips */}
        <Card>
          <CardHeader>
            <CardTitle>Tooltips</CardTitle>
            <CardDescription>Hover tooltips for additional information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Tooltip content="This is a tooltip on the top" side="top">
                <Button variant="outline">Top Tooltip</Button>
              </Tooltip>
              <Tooltip content="This is a tooltip on the bottom" side="bottom">
                <Button variant="outline">Bottom Tooltip</Button>
              </Tooltip>
              <Tooltip content="This is a tooltip on the left" side="left">
                <Button variant="outline">Left Tooltip</Button>
              </Tooltip>
              <Tooltip content="This is a tooltip on the right" side="right">
                <Button variant="outline">Right Tooltip</Button>
              </Tooltip>
            </div>
          </CardContent>
        </Card>

        {/* Interactive Demo */}
        <Card>
          <CardHeader>
            <CardTitle>Interactive Demo</CardTitle>
            <CardDescription>Test the components interactively</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Adjust Progress: {progressValue}%</span>
                <div className="flex space-x-2">
                  <Button size="sm" onClick={() => setProgressValue(Math.max(0, progressValue - 10))}>-10</Button>
                  <Button size="sm" onClick={() => setProgressValue(Math.min(100, progressValue + 10))}>+10</Button>
                </div>
              </div>
              <Progress value={progressValue} showValue />
            </div>
          </CardContent>
        </Card>

        <div className="text-center py-8">
          <p className="text-gray-400">
            This demo showcases a comprehensive collection of UI components built with React and Tailwind CSS.
          </p>
        </div>
      </div>
    </div>
  )
}
