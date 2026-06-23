"use client"
import CategoryNavbar from "@/components/shared/CategoryNavbar";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/NavBar";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
       <Navbar cartCount={10}/>
       <CategoryNavbar/>
        <main className="min-h-screen">
          {children}
          </main>
        <Footer/>
      </body>
    </html>
  )
}