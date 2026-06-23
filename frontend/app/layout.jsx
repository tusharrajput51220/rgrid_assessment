// import "./globals.css";
// import { Toaster } from "react-hot-toast";
// import { SocketProvider } from "@/context/SocketContext";

// export const metadata = {
//   title: "Online Live Polling System",
//   description: "Real-time polling system built with Next.js",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>
//         <SocketProvider>
//           {children}

//           <Toaster position="top-right" reverseOrder={false} />
//         </SocketProvider>
//       </body>
//     </html>
//   );
// }
// app/layout.js
import Providers from "./providers";
import "./globals.css"; // your global styles if you have them

export const metadata = {
  title: "Voting System",
  description: "Admin & Employee Dashboards",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
