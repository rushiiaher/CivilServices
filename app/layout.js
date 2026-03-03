import { Inter } from "next/font/google";
import "./globals.css";
import PageLayout from "../components/PageLayout";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  display: 'swap',
});

export const metadata = {
  title: "Access Free Study Materials, Mock Tests, and Expert Guidance for UPSC, MPSC, and BPSC Examinations!",
  description: "Civil Services Hub - Your trusted partner in civil services preparation. We provide comprehensive free resources for UPSC, MPSC, BPSC and other competitive examinations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <PageLayout>
        {children}
      </PageLayout>
    </html>
  );
}
