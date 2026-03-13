import { useQuery } from "@tanstack/react-query";
import type { BrandInfo, Product } from "../backend";
import { Category } from "../backend";
import { useActor } from "./useActor";

export function useAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProductsByCategory(category: Category | "all") {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "all") return actor.getAllProducts();
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBrandInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<BrandInfo>({
    queryKey: ["brandInfo"],
    queryFn: async () => {
      if (!actor) return { tagline: "Frame Your World.", about: "" };
      return actor.getBrandInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export { Category };
