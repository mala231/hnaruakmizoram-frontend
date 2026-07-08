import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getCachedCategories, getCachedDistricts } from "@/lib/queries";
import { verifyJWT } from "@/lib/auth";
import EditJobForm from "./EditJobForm";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

interface EditJobPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditJobPage({ params }: EditJobPageProps) {
  const { id } = await params;

  // 1. Verify Employer Auth
  const cookieStore = await cookies();
  const token = cookieStore.get("employer_session")?.value;
  if (!token) {
    redirect("/login");
  }

  const payload = await verifyJWT(token);
  if (!payload || payload.role !== "employer") {
    redirect("/login");
  }

  // 2. Fetch Job Details from backend API & Check Ownership
  let job: any = null;
  try {
    const res = await fetch(`${API_URL}/api/jobs/${id}`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      if (json.success) job = json.data;
    }
  } catch (err) {
    console.error("Edit job page failed to fetch job:", err);
  }

  if (!job) {
    redirect("/dashboard");
  }

  if (job.employerId !== payload.userId) {
    redirect("/dashboard");
  }

  // 3. Fetch Category and Location Dropdown lists
  const [categories, locations] = await Promise.all([
    getCachedCategories(),
    getCachedDistricts(),
  ]);

  return (
    <div className="flex-grow bg-background py-12 px-container-margin-mobile md:px-container-margin-desktop">
      <EditJobForm job={job} categories={categories} locations={locations} />
    </div>
  );
}
