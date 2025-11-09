"use client";

import { Accordion, Loader, Text, Button, Paper } from "@mantine/core";
import { useState, useEffect } from "react";
import type { Category } from "@/@types/category.type";
import { getAllCategories } from "@/actions/getCategories";

interface CategoryListProps {
  destination?: "mobile" | "desktop";
}

export default function CategoryList({
  destination = "desktop",
}: CategoryListProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);

  async function fetchCategories() {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllCategories();
      setCategories(data);
    } catch {
      setError("Unable to load categories. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  if (loading)
    return (
      <div className="flex flex-col justify-center items-center gap-3 py-16">
        <Loader size="sm" color="gray" />
        <Text size="sm" c="dimmed">
          Loading categories...
        </Text>
      </div>
    );

  if (error)
    return (
      <Paper
        shadow="xs"
        radius="md"
        p="lg"
        className="flex flex-col justify-center items-center gap-3 mx-auto my-10 w-full text-center"
      >
        <Text c="red" fw={500}>
          {error}
        </Text>
        <Button size="xs" variant="light" onClick={fetchCategories}>
          Retry
        </Button>
      </Paper>
    );

  const visibleCategories =
    destination === "mobile" ? categories : categories.slice(0, 10);

  return (
    <Accordion
      radius={0}
      value={active}
      onChange={setActive}
      className="w-full"
      transitionDuration={300}
    >
      {visibleCategories.map((cat) => (
        <Text
          key={cat.slug}
          py={12}
          px={10}
          fz="md"
          className="hover:!bg-gray-100 transition-colors duration-300 cursor-pointer"
        >
          {cat.name}
        </Text>
      ))}
    </Accordion>
  );
}
