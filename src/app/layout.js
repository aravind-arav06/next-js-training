import Header from "./components/Header";
import "./globals.css";

const RootLayout = ({ children }) => {
  return (
    <html>
      <head>
        <link rel="dns-prefetch" href="https://cdn.dummyjson.com" />
        <link
          rel="preconnect"
          href="https://cdn.dummyjson.com"
          crossOrigin="true"
        />
      </head>
      <body className="min-h-screen p-0 m-0 flex flex-col bg-blue-500">
        <Header />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
