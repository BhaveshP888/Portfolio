import {
  Html5Original,
  Css3Original,
  JavascriptOriginal,
  TypescriptOriginal,
  ReactOriginal,
  NextjsOriginal,
  TailwindcssOriginal,
  NodejsOriginal,
  ExpressOriginal,
  MongodbOriginal,
  PostgresqlOriginal,
  PrismaOriginal,
  DockerOriginal,
  GithubactionsOriginal,
  GitOriginal,
  ReduxOriginal,
  SupabaseOriginal,
  RedisOriginal,
  SqliteOriginal,
  FastifyOriginal,
  BunOriginal,
  VitejsOriginal,
  VitestOriginal,
} from "devicons-react";
import {
  SiShadcnui,
  SiJsonwebtokens,
  SiGoogle,
  SiOpenai,
  SiTurborepo,
  SiZod,
  SiVercel,
  SiTurso,
} from "react-icons/si";
import {
  Key,
  Fingerprint,
  Database,
  Stack,
} from "@phosphor-icons/react/dist/ssr";

const iconMap: Record<string, React.ElementType> = {
  HTML: Html5Original,
  CSS: Css3Original,
  JavaScript: JavascriptOriginal,
  TypeScript: TypescriptOriginal,
  React: ReactOriginal,
  "React.js": ReactOriginal,
  "React 19": ReactOriginal,
  "Next.js": NextjsOriginal,
  "Next.js 16": NextjsOriginal,
  "Tailwind CSS": TailwindcssOriginal,
  TailwindCSS: TailwindcssOriginal,
  "shadcn/ui": SiShadcnui,
  "Node.js": NodejsOriginal,
  "Express.js": ExpressOriginal,
  Fastify: FastifyOriginal,
  Redis: RedisOriginal,
  BullMQ: RedisOriginal,
  SQLite: SqliteOriginal,
  "Turso LibSQL": SiTurso,
  MongoDB: MongodbOriginal,
  PostgreSQL: PostgresqlOriginal,
  pgvector: Database,
  Prisma: PrismaOriginal,
  "Prisma 7": PrismaOriginal,
  "Prisma ORM": PrismaOriginal,
  Docker: DockerOriginal,
  "CI/CD": GithubactionsOriginal,
  Git: GitOriginal,
  "Redux Toolkit": ReduxOriginal,
  Zustand: Stack,
  Turborepo: SiTurborepo,
  Bun: BunOriginal,
  Vite: VitejsOriginal,
  Vitest: VitestOriginal,
  Supabase: SupabaseOriginal,
  "Supabase Auth": SupabaseOriginal,
  "Gemini API": SiGoogle,
  "Vercel AI SDK": SiVercel,
  Zod: SiZod,
  WebCrypto: Key,
  WebAuthn: Fingerprint,
  "JWT Authentication": SiJsonwebtokens,
  OpenAI: SiOpenai,
};

const colorMap: Record<string, string> = {
  "Gemini API": "#4285F4",
  "JWT Authentication": "#D63AFF",
  OpenAI: "#10A37F",
  Turborepo: "#EF4444",
  Zod: "#3E67B1",
  "Turso LibSQL": "#10B981",
  WebCrypto: "#10B981",
  WebAuthn: "#10B981",
  pgvector: "#336791",
  Zustand: "#d97706",
};

const invertInDarkSet = new Set([
  "Express.js",
  "Fastify",
  "Next.js",
  "Next.js 16",
  "Prisma",
  "Prisma 7",
  "Prisma ORM",
]);

export default function TechIcon({
  name,
  className = "w-4 h-4",
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name];
  if (!Icon) return null;

  const color = colorMap[name];
  const needsInvert = invertInDarkSet.has(name);
  return (
    <Icon
      className={`${className}${needsInvert ? " tech-icon-invert" : ""}`}
      style={color ? { color } : undefined}
      aria-hidden="true"
    />
  );
}
