import React from "react";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div>
    {/* You can add a header, footer, or sidebar here if needed */}
    {children}
  </div>
);

export default Layout;
