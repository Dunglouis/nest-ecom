/// luật chung cho tất cả các loại hasher
export abstract class PasswordHasherStrategy {
  abstract hash(password: string): Promise<string>;
  abstract compare(password: string, passwordHash: string): Promise<boolean>;
}
