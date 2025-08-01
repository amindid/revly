'use client';

import dynamic from "next/dynamic";
import Link from "next/link";

const AntdLayout = dynamic(() => import("antd").then((mod) => mod.Layout), { ssr: false });
const AntdMenu = dynamic(() => import("antd").then((mod) => mod.Menu), { ssr: false });
const AntdSider = dynamic(() => import("antd").then((mod) => mod.Layout.Sider), { ssr: false });
const AntdContent = dynamic(() => import("antd").then((mod) => mod.Layout.Content), { ssr: false });
const AntdMenuItem = dynamic(() => import("antd").then((mod) => mod.Menu.Item), { ssr: false });

export default function AntdLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <AntdLayout style={{ minHeight: "100vh" }}>
      <AntdSider>
        <AntdMenu theme="dark" mode="inline">
          <AntdMenuItem key="vendors"><Link href="/vendors">Vendors</Link></AntdMenuItem>
          <AntdMenuItem key="users"><Link href="/users">Users</Link></AntdMenuItem>
        </AntdMenu>
      </AntdSider>
      <AntdLayout>
        <AntdContent style={{ padding: 20 }}>{children}</AntdContent>
      </AntdLayout>
    </AntdLayout>
  );
}