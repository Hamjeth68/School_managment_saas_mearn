"use client";
import Link from "next/link";
import type React from "react";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuthStore, useAuthActions } from "@/lib/store/auth-store";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  ClipboardList,
  DollarSign,
  Calendar,
  Settings,
  ChevronDown,
  ChevronRight,
  UserPlus,
  BarChart3,
  FileText,
  PlusCircle,
  Target,
  Heart,
  Bus,
  Building,
  BookOpen,
  Award,
  Clock,
  TrendingUp,
  UserCheck,
  CreditCard,
  LogOut,
  AlertTriangle,
  Eye,
  School,
  FileSpreadsheet,
  Download,
  Megaphone,
  MessagesSquare,
  Users2,
  BellRing,
  MessageCircle,
} from "lucide-react";
import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarSeparator,
  SidebarInput,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";

interface SidebarProps {
  className?: string;
}

interface NavigationItem {
  title: string;
  href?: string;
  icon: any;
  roles: string[];
  badge?: string;
  children?: NavigationItem[];
  isNew?: boolean;
}

const getAdvancedNavigationItems = (role: string): NavigationItem[] => {
  const baseItems: NavigationItem[] = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      roles: ["admin", "teacher", "student", "parent"],
    },
  ];

  const studentManagementItems: NavigationItem[] = [
    {
      title: "Student Management",
      icon: Users,
      roles: ["admin", "teacher"],
      children: [
        {
          title: "Student Directory",
          href: "/students",
          icon: Users,
          roles: ["admin", "teacher"],
        },
        {
          title: "Add New Student",
          href: "/students/new",
          icon: UserPlus,
          roles: ["admin"],
          isNew: true,
        },
        {
          title: "Student Profiles",
          href: "/students/profiles",
          icon: Eye,
          roles: ["admin", "teacher"],
        },
        {
          title: "Documents",
          href: "/students/documents",
          icon: FileText,
          roles: ["admin", "teacher"],
          isNew: true,
        },
        {
          title: "Student Analytics",
          href: "/students/analytics",
          icon: TrendingUp,
          roles: ["admin", "teacher"],
        },
      ],
    },
    {
      title: "Teacher Management",
      icon: UserCheck,
      roles: ["admin", "teacher"],
      children: [
        {
          title: "Teacher Directory",
          href: "/teachers",
          icon: UserCheck,
          roles: ["admin", "teacher"],
        },
        {
          title: "Teacher Analytics",
          href: "/teachers/analytics",
          icon: BarChart3,
          roles: ["admin"],
        },
        {
          title: "Performance Tracking",
          href: "/teachers/performance",
          icon: TrendingUp,
          roles: ["admin"],
        },
        {
          title: "Teacher Attendance",
          href: "/teachers/attendance",
          icon: ClipboardList,
          roles: ["admin", "teacher"],
        },
      ],
    },
    {
      title: "Academic Management",
      icon: GraduationCap,
      roles: ["admin", "teacher", "student", "parent"],
      children: [
        {
          title: "Classes & Sections",
          href: "/classes",
          icon: School,
          roles: ["admin", "teacher"],
        },
        {
          title: "Gradebook",
          href: "/grades",
          icon: Award,
          roles: ["admin", "teacher"],
          isNew: true,
        },
        {
          title: "Curriculum Management",
          href: "/curriculum",
          icon: BookOpen,
          roles: ["admin", "teacher"],
          isNew: true,
        },
        {
          title: "Academic Calendar",
          href: "/academic-calendar",
          icon: Calendar,
          roles: ["admin", "teacher", "student", "parent"],
          isNew: true,
        },
        {
          title: "Timetable Management",
          href: "/teachers/timetable",
          icon: Calendar,
          roles: ["admin", "teacher"],
        },
        {
          title: "Class Assignments",
          href: "/teachers/assignments",
          icon: BookOpen,
          roles: ["admin", "teacher"],
        },
      ],
    },
    {
      title: "Attendance & Performance",
      icon: ClipboardList,
      roles: ["admin", "teacher", "student", "parent"],
      children: [
        {
          title: "Attendance Management",
          href: "/attendance",
          icon: ClipboardList,
          roles: ["admin", "teacher"],
        },
        {
          title: "Performance Analytics",
          href: "/attendance/analytics",
          icon: BarChart3,
          roles: ["admin", "teacher", "parent"],
        },
        {
          title: "Progress Reports",
          href: "/progress-reports",
          icon: FileText,
          roles: ["admin", "teacher", "parent"],
        },
      ],
    },
    {
      title: "Assignments & Exams",
      icon: BookOpen,
      roles: ["admin", "teacher", "student", "parent"],
      children: [
        {
          title: "Assignments",
          href: "/assignments",
          icon: FileText,
          roles: ["admin", "teacher", "student", "parent"],
        },
        {
          title: "Create Assignment",
          href: "/assignments/create",
          icon: PlusCircle,
          roles: ["admin", "teacher"],
        },
        {
          title: "Exam Schedule",
          href: "/exams",
          icon: Calendar,
          roles: ["admin", "teacher", "student", "parent"],
        },
        {
          title: "Results",
          href: "/results",
          icon: Target,
          roles: ["admin", "teacher", "student", "parent"],
        },
      ],
    },
    {
      title: "Student Services",
      icon: Heart,
      roles: ["admin", "teacher", "student", "parent"],
      children: [
        {
          title: "Transport",
          href: "/transport",
          icon: Bus,
          roles: ["admin", "student", "parent"],
        },
        {
          title: "Hostel Management",
          href: "/hostel",
          icon: Building,
          roles: ["admin", "student", "parent"],
        },
        {
          title: "Library",
          href: "/library",
          icon: BookOpen,
          roles: ["admin", "teacher", "student"],
        },
      ],
    },
    {
      title: "Communication",
      icon: MessageCircle,
      roles: ["admin", "teacher", "student", "parent"],
      children: [
        {
          title: "Messages",
          href: "/communication/messages",
          icon: MessagesSquare,
          roles: ["admin", "teacher", "student", "parent"],
          badge: "5",
        },
        {
          title: "Announcements",
          href: "/communication/announcements",
          icon: Megaphone,
          roles: ["admin", "teacher", "student", "parent"],
        },
        {
          title: "Notifications",
          href: "/communication/notifications",
          icon: BellRing,
          roles: ["admin", "teacher", "student", "parent"],
          isNew: true,
        },
        {
          title: "Parent-Teacher",
          href: "/communication/parent-teacher",
          icon: UserCheck,
          roles: ["admin", "teacher", "parent"],
          isNew: true,
        },
        {
          title: "Class Discussions",
          href: "/communication/discussions",
          icon: Users2,
          roles: ["admin", "teacher", "student"],
          isNew: true,
        },
        {
          title: "Bulk Notifications",
          href: "/communication/bulk-notifications",
          icon: AlertTriangle,
          roles: ["admin", "teacher"],
          isNew: true,
        },
        {
          title: "Settings",
          href: "/communication/settings",
          icon: Settings,
          roles: ["admin", "teacher", "student", "parent"],
        },
      ],
    },
    {
      title: "Fee Management",
      icon: CreditCard,
      roles: ["admin", "accountant", "principal", "parent", "student"],
      children: [
        {
          title: "Fee Dashboard",
          href: "/fees",
          icon: LayoutDashboard,
          roles: ["admin", "accountant", "principal", "parent", "student"],
        },
        {
          title: "Fee Templates",
          href: "/fees/templates",
          icon: FileText,
          roles: ["admin", "accountant", "principal"],
        },
        {
          title: "Payment Records",
          href: "/fees/payments",
          icon: CreditCard,
          roles: ["admin", "accountant", "principal", "parent", "student"],
        },
        {
          title: "Fee Reports",
          href: "/fees/reports",
          icon: BarChart3,
          roles: ["admin", "accountant", "principal"],
        },
        {
          title: "Outstanding Fees",
          href: "/fees/outstanding",
          icon: AlertTriangle,
          roles: ["admin", "accountant", "principal"],
        },
        {
          title: "Fee Collection",
          href: "/fees/collection",
          icon: DollarSign,
          roles: ["admin", "accountant"],
        },
        {
          title: "Scholarships & Discounts",
          href: "/fees/scholarships",
          icon: Award,
          roles: ["admin", "principal", "student", "parent"],
        },
      ],
    },
    {
      title: "HR Management",
      icon: Users, // reuse Users icon; could swap to Briefcase if available
      roles: ["admin"],
      children: [
        {
          title: "HR Dashboard",
          href: "/hr",
          icon: LayoutDashboard,
          roles: ["admin"],
          isNew: true,
        },
        {
          title: "Employees",
          href: "/hr/employees",
          icon: Users,
          roles: ["admin"],
        },
        {
          title: "Leaves",
          href: "/hr/leaves",
          icon: ClipboardList,
          roles: ["admin"],
        },
        {
          title: "Payroll",
          href: "/hr/payroll",
          icon: FileText,
          roles: ["admin"],
        },
        {
          title: "Policies",
          href: "/hr/policies",
          icon: FileText,
          roles: ["admin"],
        },
      ],
    },

    {
      title: "System Settings",
      icon: Settings,
      roles: ["admin"],
      children: [
        {
          title: "General Settings",
          href: "/settings/general",
          icon: Settings,
          roles: ["admin"],
        },
        {
          title: "User Management",
          href: "/settings/users",
          icon: UserCheck,
          roles: ["admin"],
        },
        {
          title: "School Profile",
          href: "/settings/school",
          icon: School,
          roles: ["admin"],
        },
        {
          title: "Security Settings",
          href: "/settings/security",
          icon: Settings,
          roles: ["admin"],
        },
        {
          title: "Backup & Restore",
          href: "/settings/backup",
          icon: Download,
          roles: ["admin"],
        },
      ],
    },
  ];

  const allItems = [...baseItems, ...studentManagementItems];
  return allItems.filter((item) => item.roles.includes(role));
};

interface NavItemProps {
  item: NavigationItem;
  isCollapsed: boolean;
  level?: number;
}

function NavItem({ item, isCollapsed, level = 0 }: NavItemProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.href ? pathname === item.href : false;
  const hasActiveChild = item.children?.some(
    (child) =>
      child.href === pathname ||
      child.children?.some((grandchild) => grandchild.href === pathname)
  );

  useEffect(() => {
    if (hasActiveChild) {
      setIsOpen(true);
    }
  }, [hasActiveChild]);

  const ItemContent = () => (
    <div
      className={cn(
        "flex items-center justify-between w-full px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
        "hover:bg-accent/50 hover:text-accent-foreground",
        isActive && "bg-primary text-primary-foreground shadow-sm",
        hasActiveChild && !isActive && "bg-accent/30",
        level > 0 && "ml-4 text-xs",
        level > 1 && "ml-8",
        isCollapsed && level === 0 && "justify-center px-2"
      )}
    >
      <div className="flex items-center min-w-0">
        <item.icon
          className={cn(
            "flex-shrink-0",
            level === 0 ? "h-5 w-5" : "h-4 w-4",
            !isCollapsed && level === 0 && "mr-3",
            !isCollapsed && level > 0 && "mr-2"
          )}
        />
        {!isCollapsed && <span className="truncate">{item.title}</span>}
      </div>

      {!isCollapsed && (
        <div className="flex items-center space-x-1">
          {item.badge && (
            <Badge variant="secondary" className="h-5 px-1.5 text-xs">
              {item.badge}
            </Badge>
          )}
          {item.isNew && (
            <Badge
              variant="default"
              className="h-5 px-1.5 text-xs bg-green-500"
            >
              New
            </Badge>
          )}
          {hasChildren && (
            <div className="p-1">
              {isOpen ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );

  const ButtonWithOptionalTooltip = ({
    children,
  }: {
    children: React.ReactNode;
  }) => {
    if (isCollapsed && level === 0) {
      return (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>{children}</TooltipTrigger>
            <TooltipContent side="right">{item.title}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }
    return <>{children}</>;
  };

  if (hasChildren) {
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <ButtonWithOptionalTooltip>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full p-0 h-auto">
              <ItemContent />
            </Button>
          </CollapsibleTrigger>
        </ButtonWithOptionalTooltip>
        {!isCollapsed && (
          <CollapsibleContent className="space-y-1 mt-1">
            {item.children?.map((child, index) => (
              <NavItem
                key={child.href || `${item.title}-${index}`}
                item={child}
                isCollapsed={isCollapsed}
                level={level + 1}
              />
            ))}
          </CollapsibleContent>
        )}
      </Collapsible>
    );
  }

  if (item.href) {
    return (
      <Link href={item.href}>
        <ButtonWithOptionalTooltip>
          <Button variant="ghost" className="w-full p-0 h-auto">
            <ItemContent />
          </Button>
        </ButtonWithOptionalTooltip>
      </Link>
    );
  }

  return (
    <ButtonWithOptionalTooltip>
      <Button variant="ghost" className="w-full p-0 h-auto">
        <ItemContent />
      </Button>
    </ButtonWithOptionalTooltip>
  );
}

export function AdvancedSidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const { logout } = useAuthActions();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  if (!user) {
    return null;
  }

  const navigationItems = getAdvancedNavigationItems(user.role);

  return (
    <div className={cn("flex h-full flex-col", className)}>
      <SidebarHeader className="px-3 py-2">
        <div className="flex items-center">
          <div className="p-2 bg-brand-gradient rounded-xl mr-3 shadow-lg">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <div>
              <h2 className="text-lg font-serif font-bold text-foreground">
                EduManage Pro
              </h2>
              <p className="text-xs text-muted-foreground capitalize">
                {user.role} Portal
              </p>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <div className="mt-3">
            <SidebarInput
              placeholder="Search menu..."
              aria-label="Search navigation"
            />
          </div>
        )}
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent className="min-h-0 flex-1 px-1">
        <ScrollArea className="h-full pr-2">
          <nav
            className="space-y-2 px-2"
            role="navigation"
            aria-label="Main navigation"
          >
            {navigationItems.map((item, index) => (
              <NavItem
                key={item.href || `nav-${index}`}
                item={item}
                isCollapsed={isCollapsed}
              />
            ))}
          </nav>
        </ScrollArea>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter className="px-3 pt-3">
        <div
          className={cn(
            "flex items-center mb-3 p-2 rounded-lg border",
            isCollapsed
              ? "justify-center bg-secondary/60 border-secondary"
              : "bg-secondary/50 border-secondary"
          )}
        >
          <div className="w-10 h-10 bg-brand-gradient rounded-full flex items-center justify-center shadow-md">
            <span className="text-sm font-bold text-primary-foreground">
              {user.name?.charAt(0)?.toUpperCase() ||
                user.email?.charAt(0)?.toUpperCase() ||
                "U"}
            </span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0 ml-3">
              <p className="text-sm font-semibold text-foreground truncate">
                {user.name || "Unknown User"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user.email || "No email"}
              </p>
            </div>
          )}
        </div>

        <Button
          variant="ghost"
          className={cn(
            "w-full text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200",
            isCollapsed ? "justify-center px-0" : "justify-start px-3"
          )}
          onClick={logout}
        >
          <LogOut className={cn("h-4 w-4", !isCollapsed && "mr-2")} />
          {!isCollapsed && "Sign Out"}
        </Button>
      </SidebarFooter>
    </div>
  );
}
