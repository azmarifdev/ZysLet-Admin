"use client";
import Loader from "@/components/reusable/Loader/Loader";
import ProductDetails from "./product-details";
import {useProductDetailsQuery} from "@/redux/api/productApi";
import {useSearchParams} from "next/navigation";

const DetailProductPage = () => {
    // Fetch product details using the productId from searchParams

    const rawId = useSearchParams().get("productId");
    const id = (rawId || "").trim();
    const lowerId = id.toLowerCase();
    const hasInvalidId =
        !id || lowerId === "undefined" || lowerId === "null";

    const {
        data: productResponse,
        isLoading,
        isFetching,
    } = useProductDetailsQuery(id, {
        skip: hasInvalidId,
    });

    if (isLoading || isFetching) return <Loader />;
    if (hasInvalidId) {
        return (
            <div className="text-sm text-red-500">
                Invalid product id. Please go back and select a valid product.
            </div>
        );
    }

    const product = productResponse?.data;
    if (!product) {
        return (
            <div className="text-sm text-red-500">
                Product not found.
            </div>
        );
    }
    // console.log("product: ", product);

    return <ProductDetails product={product} />;
};

export default DetailProductPage;
