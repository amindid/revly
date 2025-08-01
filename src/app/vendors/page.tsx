"use client";
import { Table } from "antd";
import { useEffect, useState } from "react";

export default function VendorsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/api/vendors").then(res => res.json()).then(setData);
  }, []);

  const columns = [
    { title: "Name", dataIndex: "name" },
    {
      title: "Coordinates",
      render: (r: any) => (
        <a href={`https://maps.google.com?q=${r.latitude},${r.longitude}`} target="_blank">
          {r.latitude}, {r.longitude}
        </a>
      ),
    },
    { title: "Chain ID", dataIndex: "chainId" },
    { title: "Chain Name", dataIndex: "chainName" },
    { title: "Created At", dataIndex: "createdAt" },
  ];

  return <Table columns={columns} dataSource={data} rowKey="id" />;
}