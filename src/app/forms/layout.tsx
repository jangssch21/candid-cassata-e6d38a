import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secure Health Insurance Application Portal | Ultra Pro One Insurance Solutions",
  description:
    "End-to-end encrypted confidential health insurance application portal for Ultra Pro One Insurance Solutions (CDI #6020496).",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
    },
  },
};

export default function SecureFormsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
