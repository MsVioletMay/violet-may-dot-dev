import { env } from "cloudflare:workers";

import type { Route } from "./+types/home";
import { Projects } from "../projects/projects";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Violet May" },
    { name: "description", content: "Welcome to my portfolio!" },
  ];
}

export function loader() {
  return { message: env.VALUE_FROM_CLOUDFLARE };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return <Projects message={loaderData.message} />;
}
