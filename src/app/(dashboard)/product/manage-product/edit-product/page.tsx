"use client";
import ProductEdit from "@/components/pages-component/products/edit-product/ProductEdit";
import Loader from "@/components/reusable/Loader/Loader";

import {useProductDetailsQuery} from "@/redux/api/productApi";
import {useSearchParams} from "next/navigation";

const ProductEditPage = () => {
    const id = useSearchParams().get("id");

    const {
        data: productResponse,
        isLoading,
        isFetching,
    } = useProductDetailsQuery(id, {
        skip: !id,
    });

    if (!id || isLoading || isFetching) return <Loader />;

    const product = productResponse?.data;
    if (!product) return <Loader />;

    return <ProductEdit product={product} />;
};

export default ProductEditPage;
