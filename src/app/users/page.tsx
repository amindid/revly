"use client";
import { Table, Switch, Tag, Tooltip, Input } from "antd";
import { useEffect, useState } from "react";

export default function UsersPage() {
  const [data, setData] = useState([]);
  const [editingVendor, setEditingVendor] = useState<{ userId: number; vendorId: number; name: string } | null>(null);

  const fetchUsers = () => fetch("/api/users").then(res => res.json()).then(setData);
  useEffect(() => { fetchUsers(); }, []);

  const toggleUser = async (userId: number, isActive: boolean) => {
    await fetch("/api/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, isActive }),
    });
    fetchUsers();
  };

  const updateDisplayName = async (userId: number, vendorId: number, newName: string) => {
    await fetch("/api/users", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, vendorId, displayName: newName }),
    });
    setEditingVendor(null);
    fetchUsers();
  };

  const columns = [
    { title: "Email", dataIndex: "email" },
    { title: "Display Name", dataIndex: "display_name" },
    {
      title: "Active",
      render: (r: any) => (
        <Switch checked={r.is_active} onChange={val => toggleUser(r.user_id, val)} />
      ),
    },
    { title: "Created At", dataIndex: "created_at" },
    {
      title: "Vendors",
      render: (r: any) => r.vendors.map((v: any) => (
        editingVendor?.userId === r.user_id && editingVendor?.vendorId === v.id ? (
          <Input
            key={v.id}
            defaultValue={v.name}
            onPressEnter={(e: any) => updateDisplayName(r.user_id, v.id, e.target.value)}
            onBlur={(e: any) => updateDisplayName(r.user_id, v.id, e.target.value)}
            autoFocus
            style={{ width: 120 }}
          />
        ) : (
          <Tooltip key={v.id} title={`Vendor ID: ${v.id}`}>
            <Tag
              onClick={() => setEditingVendor({ userId: r.user_id, vendorId: v.id, name: v.name })}
              style={{ cursor: "pointer" }}
            >
              {v.name}
            </Tag>
          </Tooltip>
        )
      )),
    },
  ];

  return <Table columns={columns} dataSource={data} rowKey="user_id" />;
}