import { SitePhotosEditor } from "@/components/admin-content-editor";
import { canEditContent, requireAdminPage } from "@/lib/auth";
import { isImageKitConfigured } from "@/lib/imagekit";
import { getContentSnapshot } from "@/lib/content-db";

export default async function AdminSitePhotosPage() {
  const [user, snapshot] = await Promise.all([
    requireAdminPage(),
    getContentSnapshot("sitePhotos"),
  ]);
  const uploadsEnabled = isImageKitConfigured();

  return (
    <>
      <header>
        <p className="type-label text-secondary-ink">Home page</p>
        <h1 className="mt-4 type-h2">Site photos.</h1>
        <p className="mt-2 max-w-lg type-small text-muted">
          The two large photos on the home page. Player, staff, Hall of Fame and gallery
          photos are set on their own pages. Empty slots show the designed placeholder.
        </p>
        {!uploadsEnabled ? (
          <p className="mt-4 max-w-lg border border-secondary/60 bg-secondary-wash px-4 py-2 type-small text-ink">
            Uploads are off until IMAGEKIT_PRIVATE_KEY and IMAGEKIT_URL_ENDPOINT are set on the
            server. You can still paste an https image link.
          </p>
        ) : null}
      </header>

      <div className="mt-8">
        <SitePhotosEditor
          initialData={snapshot.data}
          initialRevision={snapshot.revision}
          canEdit={canEditContent(user.role)}
          uploadsEnabled={uploadsEnabled}
        />
      </div>
    </>
  );
}
