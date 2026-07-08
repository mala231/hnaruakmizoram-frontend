import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyJWT } from "@/lib/auth";
import PostJobForm from "@/components/PostJobForm";

export default async function PostJobPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("employer_session")?.value;
  const lang = cookieStore.get("lang")?.value || "mz";

  if (!sessionCookie) {
    redirect("/login?redirect=/post-job");
  }

  const payload = await verifyJWT(sessionCookie);
  if (!payload || payload.role !== "employer") {
    redirect("/login?redirect=/post-job");
  }

  return <PostJobForm lang={lang} />;
}
