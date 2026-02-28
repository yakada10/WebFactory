export default function SiteFooter({ brandName = "Siteovo" }: { brandName?: string }) {
  return (
    <footer className="mt-16 border-t border-[hsl(var(--border))]">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm opacity-80">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
          <p className="opacity-70">Powered by Siteovo</p>
        </div>
      </div>
    </footer>
  );
}