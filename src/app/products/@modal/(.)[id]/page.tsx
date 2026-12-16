type Props = {
    params: Promise<{
        id: string;
    }>;
};
import Link from "next/link";
export default async function ProductModal({ params }: Props) {
    const { id } = await params;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl">
                <Link href="/products">
                    Close
                </Link>
                <h2 className="text-2xl font-bold">
                    Product Modal
                </h2>

                <p>Product ID: {id}</p>
            </div>
        </div>
    );
}