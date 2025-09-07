import { PrismaClient } from "@prisma/client";

let prisma;

// Turbopack / hot reload üçün global saxlayırıq
if (!global.prisma) {
    global.prisma = new PrismaClient();
}

prisma = global.prisma;

export default prisma;
