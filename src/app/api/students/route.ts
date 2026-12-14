
import { NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";
///////////    unsued array
// let students = [
//     { id: 1, name: "talha", age: 48 },
//     { id: 2, name: "usman", age: 62 }
// ];
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        const page = Number(searchParams.get("page")) || 1;
        const limit = Number(searchParams.get("limit")) || 10;
        if (!Number.isInteger(page) || !Number.isInteger(limit) || page < 1 || limit < 1 || limit > 100) {
            return NextResponse.json(
                { message: "Invalid pagination parameters" },
                { status: 400 }
            );
        }

        const totalStudents = await prisma.student.count();
        const totalPages = Math.ceil(totalStudents / limit);

        const skip = (page - 1) * limit;

        const students = await prisma.student.findMany({
            skip: skip,
            take: limit,
            orderBy: {
                id: "desc"
            }
        });

        return NextResponse.json({
            currentPage: page,
            limit,
            totalStudents,
            totalPages,
            students
        });
    }
    catch (error) {
        return NextResponse.json(
            { message: "somethind went wrong" },
            { status: 500 }
        );
    }
}
///////////////     Prisma ka sath
// export async function GET() {
//     const students = await prisma.student.findMany();
//     return NextResponse.json({
//         students: students
//     });
// }
//////////       Array ka sath 
// export async function GET() {
//     try {
//         return NextResponse.json({
//             students
//         });

//     } catch (error) {
//         return NextResponse.json(
//         { message: "Something Went wrong!" },
//         { status: 500 }
//         );
//     }
// }
export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (!body.name || body.name.trim() === "") {
            return NextResponse.json(
                { message: "Name is required" },
                { status: 400 }
            );
        }

        if (typeof body.age !== "number" || body.age <= 0) {
            return NextResponse.json(
                { message: "Age must be a positive number" },
                { status: 400 }
            );
        }

        const newStudent = await prisma.student.create({
            data: {
                name: body.name.trim(),
                age: body.age
            }
        });

        return NextResponse.json({
            message: "Student added successfully!",
            student: newStudent
        }, { status: 201 });
    }
    catch (error) {
        if(error instanceof Error){
            return NextResponse.json(
                {message:error.message},
                {status:500}
            );
        }
        return NextResponse.json(
            { message: "Unknown error occured" },
            { status: 500 }
        );
    }
}
// export async function POST(request: Request) {
//     const body = await request.json();

//     if (!body.name || body.name.trim() === "") {
//         return NextResponse.json(
//             { message: "Name is required" },
//             { status: 400 }
//         );
//     }

//     if (body.age === undefined || body.age === null) {
//         return NextResponse.json(
//             { message: "Age is required" },
//             { status: 400 }
//         );
//     }

//     if (typeof body.age !== "number" || body.age <= 0) {
//         return NextResponse.json(
//             { message: "Age must be a positive number" },
//             { status: 400 }
//         );
//     }

//     const newStudent = {
//         id: Date.now(),
//         name: body.name.trim(),
//         age: body.age
//     };

//     students.push(newStudent);

//     return NextResponse.json(
//         {
//             message: "Student added successfully!",
//             student: newStudent
//         },
//         { status: 201 }
//     );
// }

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        const id = Number(searchParams.get("id"));

        if (!Number.isInteger(id) || id <= 0) {
            return NextResponse.json(
                { message: "Invalid student ID" },
                { status: 400 }
            );
        }

        const student = await prisma.student.findUnique({
            where: { id }
        });

        if (!student) {
            return NextResponse.json(
                { message: "Student not found" },
                { status: 404 }
            );
        }

        await prisma.student.delete({
            where: { id }
        });

        return NextResponse.json({
            message: "Student deleted successfully!"
        });
    } catch (error) {
        return NextResponse.json(
            { message: "something went wrong" },
            { status: 500 }
        );
    }
}
// export async function DELETE(request: Request) {
//     const { searchParams } = new URL(request.url);

//     const id = Number(searchParams.get("id"));

//     const studentExists = students.some(
//         (student) => student.id === id
//     );

//     if (!studentExists) {
//         return NextResponse.json(
//             { message: "Student not found" },
//             { status: 404 }
//         );
//     }

//     students = students.filter(
//         (student) => student.id !== id
//     );

//     return NextResponse.json({
//         message: "Student deleted successfully!"
//     });
// }

export async function PUT(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = Number(searchParams.get("id"));

        const body = await request.json();

        if (!Number.isInteger(id) || id <= 0) {
            return NextResponse.json(
                { message: "Invalid student ID" },
                { status: 400 }
            );
        }

        if (!body.name || typeof body.name !== "string" || body.name.trim() === "") {
            return NextResponse.json(
                { message: "Valid name is required" },
                { status: 400 }
            );
        }

        if (!Number.isInteger(body.age) || body.age <= 0) {
            return NextResponse.json(
                { message: "Valid age is required" },
                { status: 400 }
            );
        }

        const student = await prisma.student.findUnique({
            where: { id }
        });

        if (!student) {
            return NextResponse.json(
                { message: "Student not found" },
                { status: 404 }
            );
        }

        const updatedStudent = await prisma.student.update({
            where: { id },
            data: {
                name: body.name.trim(),
                age: body.age
            }
        });

        return NextResponse.json({
            message: "Student updated successfully!",
            student: updatedStudent
        });
    }
    catch (error) {
        return NextResponse.json(
            { message: "Something went wrong!" },
            { status: 500 }
        );
    }
}
// export async function PUT(request: Request) {
//     const { searchParams } = new URL(request.url);

//     const id = Number(searchParams.get("id"));

//     const body = await request.json();

//     const index = students.findIndex(
//         (student) => student.id === id
//     );

//     if (index === -1) {
//         return NextResponse.json(
//             { message: "Student not found" },
//             { status: 404 }
//         );
//     }

//     students[index] = {
//         id: id,
//         name: body.name,
//         age: body.age
//     };

//     return NextResponse.json({
//         message: "Student updated successfully!",
//         student: students[index]
//     });
// }

export async function PATCH(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = Number(searchParams.get("id"));

        const body = await request.json();

        if (!Number.isInteger(id) || id <= 0) {
            return NextResponse.json(
                { message: "Invalid student ID" },
                { status: 400 }
            );
        }

        const student = await prisma.student.findUnique({
            where: { id }
        });

        if (!student) {
            return NextResponse.json(
                { message: "Student not found" },
                { status: 404 }
            );
        }
        if (body.name !== undefined) {
            if (typeof body.name !== "string" || body.name.trim() === "") {
                return NextResponse.json(
                    { message: "Invalid name" },
                    { status: 400 }
                );
            }
        }
        if (body.age !== undefined) {
            if (typeof body.age !== "number" || !Number.isInteger(body.age) ||
                body.age <= 0) {
                return NextResponse.json(
                    { message: "Invalid age" },
                    { status: 400 }
                );
            }
        }
        if (body.name === undefined && body.age === undefined) {
            return NextResponse.json(
                { message: "At least one field is required" },
                { status: 400 }
            );
        }

        const updatedStudent = await prisma.student.update({
            where: { id },
            data: {
                ...(body.name !== undefined && { name: body.name.trim() }),
                ...(body.age !== undefined && { age: body.age })
            }
        });


        return NextResponse.json({
            message: "Student partially updated!",
            student: updatedStudent
        });
    } catch (error) {
        return NextResponse.json(
            { message: "Something went wrong!" },
            { status: 500 }
        );
    }
}
// export async function PATCH(request: Request) {
//     const { searchParams } = new URL(request.url);

//     const id = Number(searchParams.get("id"));

//     const body = await request.json();

//     const student = students.find(
//         (item) => item.id === id
//     );

//     if (!student) {
//         return NextResponse.json(
//             { message: "Student not found" },
//             { status: 404 }
//         );
//     }

//     if (body.name !== undefined) {
//         student.name = body.name;
//     }

//     if (body.age !== undefined) {
//         student.age = body.age;
//     }

//     return NextResponse.json({
//         message: "Student partially updated!",
//         student: student
//     });
// }