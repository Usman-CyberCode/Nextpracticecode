type ProductProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function ProductDetails({
    params,
}: ProductProps) {
    const { id } = await params;

    return (
        <div>
            <h1>Product Details</h1>
            <p>Product ID: {id}</p>
        </div>
    );
}