// ./app/layout.tsx (Simplified for clarity)

// ... (imports) ...
import CustomLayout from '../components/CustomLayout'; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      {/* 🛑 ADD THE TAILWIND BACKGROUND/TEXT CLASS HERE */}
      <body className="bg-gray-100 text-gray-800 antialiased"> 
        <CustomLayout>
          {children} 
        </CustomLayout>
      </body>
    </html>
  );
}