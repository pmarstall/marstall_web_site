export interface PhotoAlbum {
  title: string;
  description?: string;
  url: string;
  coverImageUrl?: string;
}

function getAlbums(): PhotoAlbum[] {
  try {
    return JSON.parse(process.env.PHOTO_ALBUMS ?? "[]");
  } catch {
    return [];
  }
}

export default function PhotosPage() {
  const albums = getAlbums();

  return (
    <div>
      <h1 className="text-3xl font-bold text-stone-800 mb-2">Family Photos</h1>
      <p className="text-stone-500 mb-8">
        Our shared Google Photos albums. Click any album to view it.
      </p>

      {albums.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-stone-400 text-sm">
            No albums configured yet. Add your Google Photos shared album links
            to the <code className="font-mono">PHOTO_ALBUMS</code> environment
            variable.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {albums.map((album) => (
            <a
              key={album.url}
              href={album.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl bg-white border border-stone-200 overflow-hidden hover:border-stone-400 hover:shadow-md transition-all"
            >
              {album.coverImageUrl ? (
                <div
                  className="h-44 bg-cover bg-center bg-stone-100"
                  style={{ backgroundImage: `url(${album.coverImageUrl})` }}
                />
              ) : (
                <div className="h-44 bg-stone-100 flex items-center justify-center text-stone-300 text-5xl">
                  📷
                </div>
              )}
              <div className="p-4">
                <h2 className="font-semibold text-stone-800 group-hover:text-stone-600 mb-1">
                  {album.title}
                </h2>
                {album.description && (
                  <p className="text-stone-500 text-sm">{album.description}</p>
                )}
                <span className="mt-2 inline-block text-xs text-blue-600 group-hover:underline">
                  Open in Google Photos ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
