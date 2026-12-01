import { getGalleryItems, formatDate } from "@/sanity/queries";

export async function GallerySection() {
  const items = await getGalleryItems();
  if (items.length === 0) return null;

  return (
    <section id="gallery" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8">
      <h2 className="text-3xl sm:text-4xl">Gallery.</h2>
      <p className="mt-4 max-w-[56ch] text-lg">
        Moments from events, programmes and conversations.
      </p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item._id}>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-flame/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${item.url}?w=900&auto=format`}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            {(item.caption || item.eventDate) && (
              <p className="mt-3 text-[0.95rem]">
                {item.caption}
                {item.caption && item.eventDate ? " • " : ""}
                {item.eventDate ? formatDate(item.eventDate) : ""}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}