import { cookies } from "next/headers";

export default async function ServerCheck() {
    const cookieStore = await cookies();

    const hasToken = cookieStore.has("token");

    return (
        <div>
            <h1>Server Cookie Check</h1>

            <p>
                {hasToken
                    ? "Token is available"
                    : "Token is missing"}
            </p>
        </div>
    );
}