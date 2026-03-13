import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BrandInfo {
    about: string;
    tagline: string;
}
export interface Product {
    name: string;
    description: string;
    imageKey: string;
    category: Category;
    priceCents: bigint;
}
export enum Category {
    gifts = "gifts",
    frames = "frames",
    prints = "prints",
    gallerySets = "gallerySets"
}
export interface backendInterface {
    getAllProducts(): Promise<Array<Product>>;
    getBrandInfo(): Promise<BrandInfo>;
    getProductByName(name: string): Promise<Product>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
}
