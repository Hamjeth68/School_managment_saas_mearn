"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminLayout } from "@/components/layouts/AdminLayout";
import { EnhancedTeacherForm } from "@/components/teachers/enhanced-teacher-form";
import { useToast } from "@/hooks/use-toast";

export default function NewTeacherPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      console.log("Creating teacher with enhanced data:", data);
      
      // Simulate API call with enhanced data processing
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      toast({
        title: "Success!",
        description: "Teacher profile created successfully with all documents uploaded.",
      });
      
      router.push("/teachers");
    } catch (error) {
      console.error("Error creating teacher:", error);
      toast({
        title: "Error",
        description: "Failed to create teacher profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push("/teachers");
  };

  return (
    <AdminLayout>
      <EnhancedTeacherForm 
        onSubmit={handleSubmit} 
        onCancel={handleCancel} 
        isLoading={isLoading} 
      />
    </AdminLayout>
  );
}
