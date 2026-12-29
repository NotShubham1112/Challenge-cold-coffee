import FloatingDockDemo from "@/components/floating-dock-demo";

export default function DockPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1240px] flex-col justify-center px-[var(--page-gutter)] py-12">
      <FloatingDockDemo />
    </main>
  );
}
