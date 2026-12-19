import pool from "../../../lib/db";

export async function GET() {
    try {
        const result = await pool.query(
            "SELECT * FROM product ORDER BY id ASC"
        );

        return Response.json(result.rows);

    } catch (error) {
        console.error("Database Error:", error);

        return Response.json(
            { message: "Failed to fetch products" },
            { status: 500 }
        );
    }
}



export async function POST(request) {
    try {
        const { name, category, price } = await request.json();

        if (!name || !name.trim()) {
            return Response.json(
                { message: "Name is required" },
                { status: 400 }
            );
        }

        if (name.trim().length > 100) {
            return Response.json(
                { message: "Name must be 100 characters or less" },
                { status: 400 }
            );
        }

        if (!category || !category.trim()) {
            return Response.json(
                { message: "Category is required" },
                { status: 400 }
            );
        }

        if (category.trim().length > 50) {
            return Response.json(
                { message: "Category must be 50 characters or less" },
                { status: 400 }
            );
        }

        if (
            price === "" ||
            price == null ||
            !Number.isFinite(Number(price)) ||
            Number(price) < 0
        ) {
            return Response.json(
                { message: "Price must be 0 or more" },
                { status: 400 }
            );
        }

        const result = await pool.query(
            "INSERT INTO product (name, category, price) VALUES ($1, $2, $3) RETURNING *",
            [name.trim(), category.trim(), Number(price)]
        );

        return Response.json(result.rows[0], {
            status: 201
        });

    } catch (error) {
        console.error("Insert Error:", error);

        return Response.json(
            { message: "Failed to add product" },
            { status: 500 }
        );
    }
}

export async function PUT(request) {
    try {
        const { id, name, category, price } = await request.json();

        if (!id || !Number.isInteger(Number(id))) {
            return Response.json(
                { message: "Invalid product ID" },
                { status: 400 }
            );
        }

        if (!name || !name.trim()) {
            return Response.json(
                { message: "Name is required" },
                { status: 400 }
            );
        }

        if (name.trim().length > 100) {
            return Response.json(
                { message: "Name must be 100 characters or less" },
                { status: 400 }
            );
        }

        if (!category || !category.trim()) {
            return Response.json(
                { message: "Category is required" },
                { status: 400 }
            );
        }

        if (category.trim().length > 50) {
            return Response.json(
                { message: "Category must be 50 characters or less" },
                { status: 400 }
            );
        }

        if (
            price === "" ||
            price == null ||
            !Number.isFinite(Number(price)) ||
            Number(price) < 0
        ) {
            return Response.json(
                { message: "Price must be 0 or more" },
                { status: 400 }
            );
        }

        const result = await pool.query(
            "UPDATE product SET name=$1, category=$2, price=$3 WHERE id=$4 RETURNING *",
            [name.trim(), category.trim(), Number(price), id]
        );

        if (result.rows.length === 0) {
            return Response.json(
                { message: "Product not found" },
                { status: 404 }
            );
        }

        return Response.json(result.rows[0]);

    } catch (error) {
        console.error(error);

        return Response.json(
            { message: "Failed to update product" },
            { status: 500 }
        );
    }
}

export async function DELETE(request) {
    try {
        const { id } = await request.json();

        if (!id || !Number.isInteger(Number(id))) {
            return Response.json(
                { message: "Invalid product ID" },
                { status: 400 }
            );
        }

        const result = await pool.query(
            "DELETE FROM product WHERE id=$1 RETURNING *",
            [Number(id)]
        );

        if (result.rows.length === 0) {
            return Response.json(
                { message: "Product not found" },
                { status: 404 }
            );
        }

        return Response.json({
            message: "Product deleted successfully",
            product: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        return Response.json(
            { message: "Failed to delete product" },
            { status: 500 }
        );
    }
}