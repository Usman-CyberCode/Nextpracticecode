import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function GET(
    request: Request,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params;

    const studentId = Number(id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
    return NextResponse.json(
        { message: "Invalid student ID" },
        { status: 400 }
    );
}
    const student = await prisma.student.findUnique({
        where: {
            id: studentId
        }
    });

    if (!student) {
        return NextResponse.json(
            { message: "Student not found" },
            { status: 404 }
        );
    }

    return NextResponse.json({ student });
}