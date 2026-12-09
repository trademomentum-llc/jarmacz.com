import "dotenv/config";

export class MissingConfigurationError extends Error {
  constructor(name: string) {
    super(`Missing required environment variable: ${name}`);
    this.name = "MissingConfigurationError";
  }
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new MissingConfigurationError(name);
  }
  return value;
}

// Validate when a feature is used so public routes do not require DB/OAuth secrets.
export const env = {
  get blobReadWriteToken() { return required("BLOB_READ_WRITE_TOKEN"); },
  get appId() { return required("APP_ID"); },
  get appSecret() { return required("APP_SECRET"); },
  get isProduction() { return process.env.NODE_ENV === "production"; },
  get databaseUrl() { return required("DATABASE_URL"); },
  get kimiAuthUrl() { return required("KIMI_AUTH_URL"); },
  get kimiOpenUrl() { return required("KIMI_OPEN_URL"); },
  get ownerUnionId() { return process.env.OWNER_UNION_ID ?? ""; },
};
