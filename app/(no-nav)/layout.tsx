import ScrollToTop from "@/components/layout/ScrollToTop";

export default function NoNavLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="min-h-screen">
        {children}
      </main>
      <ScrollToTop />
    </>
  );
}
