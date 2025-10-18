"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, CreditCard, FileCheck, FileSignature } from "lucide-react";
import { IDCardGenerator } from "@/components/students/documents/id-card-generator";

export default function StudentDocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Student Documents
          </h2>
          <p className="text-muted-foreground">
            Generate and manage student documents and certificates
          </p>
        </div>
      </div>

      <Tabs defaultValue="id-cards" className="space-y-4">
        <TabsList>
          <TabsTrigger value="id-cards" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            ID Cards
          </TabsTrigger>
          <TabsTrigger value="certificates" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Certificates
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center gap-2">
            <FileSignature className="h-4 w-4" />
            Reports
          </TabsTrigger>
        </TabsList>

        <TabsContent value="id-cards" className="space-y-4">
          <IDCardGenerator />
        </TabsContent>

        <TabsContent value="certificates">
          <Card>
            <CardHeader>
              <CardTitle>Certificates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex flex-col items-center justify-center gap-4 text-muted-foreground">
                <FileCheck className="h-12 w-12" />
                <p>Certificate Generator</p>
                <p className="text-sm text-center max-w-md">
                  Generate various certificates including Character
                  Certificates, Bonafide Certificates, and more.
                </p>
                <Button>Generate Certificates</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Document Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex flex-col items-center justify-center gap-4 text-muted-foreground">
                <FileSignature className="h-12 w-12" />
                <p>Document Reports</p>
                <p className="text-sm text-center max-w-md">
                  View and export reports of all generated documents and
                  certificates.
                </p>
                <Button>View Reports</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
