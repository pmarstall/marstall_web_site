import { auth, signOut } from "@/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function FamilyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <header className="bg-stone-800 text-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <nav className="flex items-center gap-6">
            <Link
              href="/family"
              className="font-semibold text-lg tracking-tight hover:text-stone-300 transition-colors"
            >
              Marstall Family
            </Link>
            <Link
              href="/family/photos"
              className="text-stone-300 hover:text-white transition-colors text-sm"
            >
              Photos
            </Link>
            <Link
              href="/family/vacation"
              className="text-stone-300 hover:text-white transition-colors text-sm"
            >
              Vacation Planning
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-stone-400 text-sm hidden sm:block">
              {session.user?.name}
            </span>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button
                type="submit"
                className="text-stone-400 hover:text-white text-sm transition-colors"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {children}
      </main>
    </div>
  );
}
