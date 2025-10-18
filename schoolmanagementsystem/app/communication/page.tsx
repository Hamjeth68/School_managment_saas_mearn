"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MessageSquare,
  Bell,
  BellRing,
  MessagesSquare,
  Users,
  Megaphone,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CommunicationPage() {
  const pathname = usePathname();
  const activeTab = pathname.split("/")[2] || "messages";

  const tabs = [
    {
      id: "messages",
      name: "Messages",
      icon: <MessageSquare className="h-4 w-4 mr-2" />,
      roles: ["admin", "teacher", "student", "parent"],
    },
    {
      id: "announcements",
      name: "Announcements",
      icon: <Bell className="h-4 w-4 mr-2" />,
      roles: ["admin", "teacher", "student", "parent"],
    },
    {
      id: "notifications",
      name: "Notifications",
      icon: <BellRing className="h-4 w-4 mr-2" />,
      roles: ["admin", "teacher", "student", "parent"],
    },
    {
      id: "parent-teacher",
      name: "Parent-Teacher",
      icon: <MessagesSquare className="h-4 w-4 mr-2" />,
      roles: ["admin", "teacher", "parent"],
    },
    {
      id: "class-discussions",
      name: "Class Discussions",
      icon: <Users className="h-4 w-4 mr-2" />,
      roles: ["admin", "teacher", "student"],
    },
    {
      id: "bulk",
      name: "Bulk Notifications",
      icon: <Megaphone className="h-4 w-4 mr-2" />,
      roles: ["admin", "teacher"],
    },
    {
      id: "settings",
      name: "Settings",
      icon: <Settings className="h-4 w-4 mr-2" />,
      roles: ["admin", "teacher", "parent"],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Communication Center
          </h2>
          <p className="text-muted-foreground">
            Connect with students, parents, and staff through our communication
            tools
          </p>
        </div>
      </div>

      <Tabs defaultValue={activeTab} className="space-y-4">
        <TabsList className="w-full justify-start overflow-x-auto">
          {tabs.map((tab) => (
            <Link
              href={`/communication/${tab.id}`}
              key={tab.id}
              className="mr-2"
            >
              <TabsTrigger value={tab.id}>
                {tab.icon}
                {tab.name}
              </TabsTrigger>
            </Link>
          ))}
        </TabsList>

        <TabsContent value="messages" className="space-y-4">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Messages</h3>
            <p className="text-muted-foreground">
              Your direct messages will appear here. Select a conversation to
              get started.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="announcements" className="space-y-4">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Announcements</h3>
            <p className="text-muted-foreground">
              View and create important announcements for your school community.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Notifications</h3>
            <p className="text-muted-foreground">
              Your notifications will appear here. You can manage your
              notification preferences in Settings.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="parent-teacher" className="space-y-4">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">
              Parent-Teacher Communication
            </h3>
            <p className="text-muted-foreground">
              Connect with parents or teachers to discuss student progress and
              important updates.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="class-discussions" className="space-y-4">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Class Discussions</h3>
            <p className="text-muted-foreground">
              Participate in class discussions and collaborate with your
              classmates and teachers.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="bulk" className="space-y-4">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Bulk Notifications</h3>
            <p className="text-muted-foreground">
              Send important updates to multiple recipients at once. Create and
              manage notification templates.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Communication Settings</h3>
            <p className="text-muted-foreground">
              Customize your notification preferences and communication
              settings.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
