// Prisma Mock stub for Astro static prerender & edge deployment
export const prisma = {
  lead: {
    create: async (_args?: unknown) => ({ id: 'mock-lead-id' }),
    findMany: async (_args?: unknown) => [] as Lead[],
    findFirst: async (_args?: unknown) => null as Lead | null,
  },
  customer: {
    findFirst: async (_args?: unknown) => null as Record<string, unknown> | null,
    create: async (_args?: unknown) => ({ id: 'mock-customer-id' }),
  },
  $connect: async () => {},
  $disconnect: async () => {},
};

export class PrismaClient {
  lead = prisma.lead;
  customer = prisma.customer;
  $connect = prisma.$connect;
  $disconnect = prisma.$disconnect;
}

export type Lead = {
  id: string;
  name: string;
  email?: string | null;
  phone: string;
  configuration: string;
  status: string;
  createdAt: Date;
};

export default prisma;
