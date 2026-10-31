import { Editor } from "./editor";

export default async function ListPage({ params }: PageProps<"/lists/[id]">) {
  const { id } = await params;
  return <Editor id={id} />;
}
