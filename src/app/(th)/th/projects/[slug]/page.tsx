import { ProjectPage } from "@/components/ProjectPage";
import { LAB_PROJECTS } from "@/content/site";
import { projectMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

// One static page per lab project; unknown slugs are a 404 in the static export.
export const dynamicParams = false;

export function generateStaticParams() {
  return LAB_PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata("th", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectPage lang="th" slug={(await params).slug} />;
}
