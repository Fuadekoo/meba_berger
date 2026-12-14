import type { Metadata, Viewport } from "next";
import { Anton, Inter, Noto_Sans_Ethiopic } from "next/font/google";
import { PREFERENCES_SCRIPT, THEME_COLORS } from "@/lib/theme";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const ethiopic = Noto_Sans_Ethiopic({
  variable: "--font-ethiopic",
  subsets: ["ethiopic"],
});

export const metadata: Metadata = {
  title: "Meba Burger Menu | መባ በርገር · ሜኑ",
  description:
    "መባ ጁስ እና በርገር — በርገር፣ ፒዛ፣ የባህል ምግብ እና ትኩስ ጭማቂ። Meba Juice & Burger — burgers, pizza, traditional food and fresh juices.",
};

export const viewport: Viewport = {
  themeColor: THEME_COLORS.dark,
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // English + dark are the defaults; the inline script swaps in a saved choice
    // before paint, and browser extensions may add attributes, hence suppressHydrationWarning.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${anton.variable} ${ethiopic.variable} dark h-full scroll-smooth antialiased`}
      style={{ colorScheme: "dark" }}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
