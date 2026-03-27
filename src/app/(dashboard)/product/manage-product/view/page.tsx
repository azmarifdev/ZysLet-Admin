"use client";
import Loader from "@/components/reusable/Loader/Loader";
import ProductDetails from "./product-details";
import {useProductDetailsQuery} from "@/redux/api/productApi";
import {useSearchParams} from "next/navigation";

const DetailProductPage = () => {
    // Fetch product details using the productId from searchParams

    const id = useSearchParams().get("productId");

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
    // console.log("product: ", product);

    return <ProductDetails product={product} />;
};

export default DetailProductPage;
