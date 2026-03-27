"use client";
import ProductEdit from "@/components/pages-component/products/edit-product/ProductEdit";
import Loader from "@/components/reusable/Loader/Loader";

import {useProductDetailsQuery} from "@/redux/api/productApi";
import {useSearchParams} from "next/navigation";

const ProductEditPage = () => {
    const rawId = useSearchParams().get("id");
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

    return <ProductEdit product={product} />;
};

export default ProductEditPage;
