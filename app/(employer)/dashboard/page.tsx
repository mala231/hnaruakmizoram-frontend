import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyJWT } from "@/lib/auth";
import DashboardClient from "./DashboardClient";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default async function DashboardPage() {
  // 1. Verify Employer Session Auth
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("employer_session")?.value;
  const lang = cookieStore.get("lang")?.value || "mz";

  if (!sessionCookie) {
    redirect("/login");
  }

  const payload = await verifyJWT(sessionCookie);
  if (!payload || payload.role !== "employer") {
    redirect("/login");
  }

  // 2. Fetch all dashboard data from the backend in one call
  let dashboardData: any = null;
  try {
    const res = await fetch(`${API_URL}/api/employer/dashboard`, {
      headers: { Cookie: `employer_session=${sessionCookie}` },
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success) dashboardData = json.data;
    }
  } catch (err) {
    console.error("Dashboard page failed to fetch data:", err);
  }

  if (!dashboardData || !dashboardData.employer || dashboardData.employer.isDeleted) {
    redirect("/login");
  }

  const { employer, jobs, payments } = dashboardData;

  return (
    <DashboardClient
      lang={lang}
      employer={{
        username: employer.username,
        email: employer.email,
        phone: employer.phone,
        address: employer.address,
        logoUrl: employer.logoUrl,
        isVerified: employer.isVerified,
      }}
      jobs={jobs.map((j: any) => ({
        id: j.id,
        title: j.title,
        shortDescription: j.shortDescription,
        status: j.status,
        durationDays: j.durationDays,
        expiresAt: j.expiresAt ?? null,
        deadline: j.deadline,
        createdAt: j.createdAt,
        category: { name: j.category.name },
        location: { name: j.location.name },
      }))}
      payments={payments.map((p: any) => ({
        id: p.id,
        razorpayOrderId: p.razorpayOrderId,
        razorpayPaymentId: p.razorpayPaymentId,
        amount: Number(p.amount),
        durationDays: p.durationDays,
        createdAt: p.createdAt,
        jobPost: { title: p.jobPost?.title || "Deleted Listing" },
      }))}
    />
  );
}
