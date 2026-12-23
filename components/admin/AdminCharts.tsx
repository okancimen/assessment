'use client'

import dynamic from 'next/dynamic'

const loading = () => <div className="h-[200px]" />

export const AdminGrowthChart = dynamic(() => import('./GrowthLineChart'), { ssr: false, loading })
export const AdminAssessmentsChart = dynamic(() => import('./AssessmentsBarChart'), { ssr: false, loading })
