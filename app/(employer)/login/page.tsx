import { cookies } from "next/headers";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export default async function LoginPage() {
  const cookieStore = await cookies();
  const lang = cookieStore.get("lang")?.value || "mz";

  return (
    <div className="flex-grow flex items-center justify-center py-16 px-container-margin-mobile">
      <Suspense fallback={
        <div className="text-center py-8 font-semibold text-slate-500">Loading luhna...</div>
      }>
        <LoginForm lang={lang} />
      </Suspense>
    </div>
  );
}
