import { NextRequest, NextResponse } from 'next/server'
import { FeeTemplate } from '@/types/student'

// Mock data for development - replace with actual database calls
const mockFeeTemplates: FeeTemplate[] = [
  {
    id: 'template_1',
    name: 'Standard Fee Structure 2024',
    description: 'Standard fee structure for academic year 2024-25',
    academicYear: '2024-25',
    applicableClasses: ['1', '2', '3', '4', '5'],
    feeComponents: [
      {
        id: 'comp_1',
        name: 'Tuition Fee',
        type: 'tuition',
        amount: 15000,
        frequency: 'monthly',
        isOptional: false,
        description: 'Monthly tuition fee'
      },
      {
        id: 'comp_2',
        name: 'Library Fee',
        type: 'library',
        amount: 500,
        frequency: 'annual',
        isOptional: false,
        description: 'Annual library fee'
      }
    ],
    generationRules: [
      {
        id: 'rule_1',
        condition: 'grade >= 1 && grade <= 5',
        action: 'apply_all_components',
        priority: 1
      }
    ],
    isActive: true,
    createdBy: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
]

export async function GET() {
  try {
    return NextResponse.json(mockFeeTemplates)
  } catch (error) {
    console.error('Error fetching fee templates:', error)
    return NextResponse.json(
      { error: 'Failed to fetch fee templates' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const newTemplate: FeeTemplate = {
      ...body,
      id: `template_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // In a real app, save to database
    mockFeeTemplates.push(newTemplate)

    return NextResponse.json(newTemplate, { status: 201 })
  } catch (error) {
    console.error('Error creating fee template:', error)
    return NextResponse.json(
      { error: 'Failed to create fee template' },
      { status: 500 }
    )
  }
}
