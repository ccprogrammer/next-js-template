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

export default function ComponentsDemo() {
  const [switchValue, setSwitchValue] = useState(false)
  const [checkboxValue, setCheckboxValue] = useState(false)
  const [radioValue, setRadioValue] = useState("option1")
  const [selectValue, setSelectValue] = useState("")
  const [progressValue, setProgressValue] = useState(65)
  const [textareaValue, setTextareaValue] = useState("")

  const carouselItems = [
    <div key={1} className="h-48 bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center text-white text-xl font-bold">
      Carousel Slide 1
    </div>,
    <div key={2} className="h-48 bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold">
      Carousel Slide 2
    </div>,
    <div key={3} className="h-48 bg-gradient-to-r from-yellow-500 to-red-500 flex items-center justify-center text-white text-xl font-bold">
      Carousel Slide 3
    </div>,
  ]

  const selectOptions = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3", disabled: true },
    { value: "option4", label: "Option 4" },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar Demo */}
      <Navbar>
        <NavbarBrand>
          <div className="text-xl font-bold text-green-400">Component Demo</div>
        </NavbarBrand>
        <NavbarItem href="#" active>Home</NavbarItem>
        <NavbarItem href="#">About</NavbarItem>
        <NavbarItem href="#">Contact</NavbarItem>
        <Button variant="outline" size="sm">Login</Button>
      </Navbar>

      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 dark-gradient-text">UI Components Demo</h1>
          <p className="text-gray-400 text-lg">A comprehensive showcase of all available UI components</p>
        </div>

        {/* Search Bar Demo */}
        <Card>
          <CardHeader>
            <CardTitle>Search Bar</CardTitle>
            <CardDescription>Search functionality with clear button</CardDescription>
          </CardHeader>
          <CardContent>
            <SearchBar 
              placeholder="Search for components..." 
              onSearch={(value) => console.log("Search:", value)}
            />
          </CardContent>
        </Card>

        {/* Buttons Demo */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Various button styles and sizes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium">Variants</h4>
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
                <h4 className="font-medium">Sizes</h4>
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon">🚀</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form Elements Demo */}
        <Card>
          <CardHeader>
            <CardTitle>Form Elements</CardTitle>
            <CardDescription>Input fields, selects, and form controls</CardDescription>
          </CardHeader>
          <CardContent>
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
