import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { getBoss, QUEUE_NAMES } from "@/lib/queue"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ requestId: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { requestId } = await params
    const boss = await getBoss()
    
    const jobs = await boss.getJobById(QUEUE_NAMES.IMAGE_GENERATION, requestId)
    
    if (!jobs) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 })
    }

    const jobState = jobs.state
    const jobOutput = jobs.output

    let status = 'pending'
    if (jobState === 'active') {
      status = 'processing'
    } else if (jobState === 'completed') {
      status = 'completed'
    } else if (jobState === 'failed') {
      status = 'failed'
    }

    return NextResponse.json({
      requestId,
      status,
      output: jobOutput,
      completedOn: jobs.completedOn,
      failedReason: jobOutput && typeof jobOutput === 'object' && 'error' in jobOutput ? (jobOutput as { error: string }).error : undefined,
    })
  } catch (error) {
    console.error("Error checking job status:", error)
    return NextResponse.json({ error: "Failed to check job status" }, { status: 500 })
  }
}
