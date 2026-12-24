"use client";
import { useState, useEffect } from "react";
import data from "../data/services.json";

export default function useServices() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadServices() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 800));
        setServices(data.services.filter((s) => s.isActive));
        setCategories(data.categories);
      } catch (err) {
        setError("Could not load services. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    loadServices();
  }, []);

  return { services, categories, loading, error };
}