import { Layout, Menu } from "antd";
import Sider from "antd/es/layout/Sider";
import Link from "next/link";
import "./globals.css";

const menuItems = [
  {
    key: "vendors",
    label: <Link href="/vendors">Vendors</Link>,
  },
  {
    key: "users",
    label: <Link href="/users">Users</Link>,
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Layout style={{ minHeight: "100vh" }}>
          <Sider>
            <Menu mode="inline" items={menuItems} />
          </Sider>
          <Layout style={{ padding: "24px" }}>
            <div style={{ background: "#fff", padding: 24, minHeight: "100%" }}>
              {children}
            </div>
          </Layout>
        </Layout>
      </body>
    </html>
  );
}
