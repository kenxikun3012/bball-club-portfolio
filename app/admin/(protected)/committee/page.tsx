import { CommitteeEditor } from "@/components/admin-content-editor";
import { canEditContent, requireAdminPage } from "@/lib/auth";
import { getContentSnapshot } from "@/lib/content-db";

export default async function AdminCommitteePage() {
  const [user, snapshot] = await Promise.all([
    requireAdminPage(),
    getContentSnapshot("committee"),
  ]);

  return (
    <>
      <header>
        <p className="type-label text-secondary-ink">The club</p>
        <h1 className="mt-4 type-h2">Committee.</h1>
        <p className="mt-2 max-w-lg type-small text-muted">
          The elected roles shown in The club section of the home page, in this order. Use
          Move up and Move down to reorder. Changes go live as soon as you save.
        </p>
      </header>

      <div className="mt-8">
        <CommitteeEditor
          initialData={snapshot.data}
          initialRevision={snapshot.revision}
          canEdit={canEditContent(user.role)}
        />
      </div>
    </>
  );
}
