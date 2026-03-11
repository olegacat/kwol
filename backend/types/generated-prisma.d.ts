/**
 * Объявление типа для сгенерированного Prisma-клиента.
 * Реальный клиент появляется после выполнения: pnpm exec prisma generate
 */
declare module "../generated/prisma" {
  import type { PrismaClient } from "@prisma/client";
  export { PrismaClient };
}
