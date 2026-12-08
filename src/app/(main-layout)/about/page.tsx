
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-20 text-center">
        <span className="inline-flex rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-400">
          About PixelMart
        </span>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Your Creative Ideas,
          <span className="block text-indigo-500">
            Powered by Digital Assets.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
          PixelMart is a multi-vendor digital product marketplace
          designed to connect talented creators with people who
          need high-quality digital resources. Whether you are a
          designer, developer, entrepreneur, or creative
          professional, PixelMart makes discovering and selling
          digital products simple and accessible.
        </p>
      </section>

      {/* Mission Section */}
      <section className="border-y border-zinc-800 bg-zinc-900/50">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
              Our Mission
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Making Digital Creativity Accessible to Everyone
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Our mission is to build a trusted digital marketplace
              where creators can showcase their work, grow their
              businesses, and reach a wider audience. At the same
              time, buyers can easily discover useful, creative,
              and professionally crafted digital resources.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              We believe great digital products should be easy to
              discover, simple to purchase, and convenient to use.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              {
                title: 'For Creators',
                description:
                  'A platform to showcase, publish, and sell digital products.',
                icon: '🎨',
              },
              {
                title: 'For Buyers',
                description:
                  'Discover useful digital resources for your next project.',
                icon: '🛍️',
              },
              {
                title: 'Quality Focused',
                description:
                  'A marketplace designed around product quality and value.',
                icon: '✨',
              },
              {
                title: 'Easy Access',
                description:
                  'A convenient experience for discovering digital products.',
                icon: '⚡',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"
              >
                <span className="text-3xl">{item.icon}</span>
                <h3 className="mt-4 font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            What We Offer
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Everything You Need in One Marketplace
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-zinc-400">
            From creative templates to development resources,
            PixelMart brings different digital products together
            in one convenient place.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Creative Resources',
              description:
                'Explore design assets, templates, graphics, and other creative resources.',
              icon: '🎨',
            },
            {
              title: 'Developer Tools',
              description:
                'Find useful code resources, UI kits, components, and development materials.',
              icon: '💻',
            },
            {
              title: 'Digital Templates',
              description:
                'Discover ready-to-use templates that help simplify your everyday work.',
              icon: '📁',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-7 transition hover:-translate-y-1 hover:border-indigo-500/50"
            >
              <span className="text-4xl">{item.icon}</span>
              <h3 className="mt-5 text-xl font-bold">
                {item.title}
              </h3>
              <p className="mt-3 leading-7 text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why PixelMart */}
      <section className="border-y border-zinc-800 bg-zinc-900/50">
        <div className="mx-auto max-w-5xl px-4 py-20">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
              Why PixelMart
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Built for a Better Digital Experience
            </h2>
          </div>

          <div className="mt-12 space-y-8">
            {[
              {
                title: 'Trusted Marketplace',
                description:
                  'We aim to create a reliable environment where buyers and sellers can interact with confidence.',
              },
              {
                title: 'Quality-Focused Products',
                description:
                  'Our marketplace is designed to encourage useful, well-presented, and valuable digital products.',
              },
              {
                title: 'Secure Transactions',
                description:
                  'A secure payment experience helps buyers complete purchases with greater confidence.',
              },
              {
                title: 'Convenient Digital Delivery',
                description:
                  'Access purchased digital products through a convenient download experience.',
              },
              {
                title: 'Opportunities for Creators',
                description:
                  'Sellers can share their creativity, reach potential customers, and build their digital businesses.',
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 font-bold text-indigo-400">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div>
                  <h3 className="text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-7 text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Be Part of the Creative Community
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-zinc-400">
          Whether you are looking for the perfect digital resource
          or ready to share your own creations with the world,
          PixelMart is here to support your journey.
          Discover new possibilities and turn your ideas into
          something meaningful.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="/explore"
            className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500"
          >
            Explore Products
          </a>

          <a
            href="/become-seller"
            className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-white transition hover:bg-zinc-800"
          >
            Become a Seller
          </a>
        </div>
      </section>
    </main>
  );
}
