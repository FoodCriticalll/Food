import prisma from "@/lib/prisma";

export async function GET(req) {
    try {
        const recipes = await prisma.recipe.findMany({
            include: {
                category: true,
                cuisine: true,
                recipeVarieties: { include: { variety: true } },
            },
        });

        return new Response(JSON.stringify(recipes), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        console.error(error);
        return new Response(
            JSON.stringify({ error: "Something went wrong" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
        );
    }
}
