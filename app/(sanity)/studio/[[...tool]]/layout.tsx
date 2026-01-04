import type { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Next Gen',
    description: 'Next Gen',
}


function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head></head>
      <body>{children}</body>
    </html>
  );
}


export default Layout