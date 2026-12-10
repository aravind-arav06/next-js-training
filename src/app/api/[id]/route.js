export async function GET(request, { params }) {
    const id = (await params).id
    const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
  ];
    const user = users.find((user) => user.id === Number(id));
    if (!user) {
        return new Response(JSON.stringify({ message: "User not found" }), {
            status: 404,
        });
    }
    return new Response(JSON.stringify(user), {
        status: 200,
        headers: {
            "Content-Type": "application/json"
        }
    });
}