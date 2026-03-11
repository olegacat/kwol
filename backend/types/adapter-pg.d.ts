/**
 * Объявление типа для @prisma/adapter-pg (если пакет не подхватывается IDE).
 * Установка: pnpm install
 */
declare module "@prisma/adapter-pg" {
  export class PrismaPg {
    constructor(options: { connectionString?: string });
  }
}
