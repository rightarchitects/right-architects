import Header from "@/components/Header";
import Image from "next/image";

/* ---------------- TEAM DATA ---------------- */

const team = [
  {
    name: "Nihal",
    role: "design head, ceo",
    image: "/team/member1.PNG",
  },
  {
    name: "nida k",
    role: "junior architect",
    image: "/team/member2.png",
  },
  {
    name: "fathimath niha",
    role: "interior designer",
    image: "/team/member3.png",
  },
  {
    name: "fahad",
    role: "intern",
    image: "/team/member4.png",
  },
  {
    name: "misla",
    role: "intern",
    image: "/team/member5.png",
  },
  {
    name: "jesbin",
    role: "intern",
    image: "/team/member6.png",
  },
  {
    name: "ajwad",
    role: "digital marketing",
    image: "/team/member7.jpeg",
  },
];

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-white text-neutral-800">

      {/* Header */}
      <Header />

      {/* Top spacing */}
      <div className="h-46 md:h-54 lg:h-50" />

      {/* Main Section */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 lg:px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Text */}
          <div className="space-y-6 lg:mt-16 xl:mt-20">

            <h1 className="text-xl md:text-3xl lg:text-3xl tracking-[0.18em] lg:tracking-[0.28em] font-semibold lowercase md:text-center lg:text-left md:mb-12 lg:mb-0">
  right architects
</h1>

<div className="space-y-4 text-[13px] md:text-sm leading-relaxed text-neutral-600 max-w-2xl md:max-w-none mx-auto md:px-6 lg:px-0 md:text-justify lg:text-left lg:mx-0 mt-8 md:mt-10">

  <p>
    Right – The Architecture, Interior, Softscape and the Furniture Store is a multidisciplinary design collective committed to delivering holistic and refined built environments. Our expertise spans architecture, interior design, landscape softscape, and curated Nilambur Teak wood furniture solutions, allowing us to offer a seamless and cohesive design experience.
  </p>

  <p>
    Driven by conceptual clarity and contextual awareness, we approach every project with precision, material sensitivity, and a deep understanding of spatial dynamics. Our integrated methodology ensures that structure, interior articulation, landscape elements, and furnishings align harmoniously.
  </p>

  <p>
    At Right, we believe design is not merely construction — it is the orchestration of space, emotion, and identity into environments that endure.
  </p>

</div>
          </div>

          {/* Image */}
          <div className="relative w-full max-w-md mx-auto lg:max-w-none aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/hero/structure4.png"
              alt="Right Architects studio"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </section>

{/* Services Section */}
<section className="mx-auto max-w-7xl px-6 md:px-10 lg:px-6 mt-24 pb-32">

  <div className="grid md:grid-cols-3 gap-12 md:gap-16 text-center lg:text-left">

    {/* Service 1 */}
    <div className="space-y-3">

      <h3 className="lowercase tracking-[0.2em] text-[11px] md:text-xs font-semibold text-neutral-500">
        architecture
      </h3>

      <p className="text-[13px] md:text-sm text-neutral-600 leading-relaxed">
        Residential and architectural design focused on thoughtful
        spatial planning, contextual design, and lasting aesthetics.
      </p>

    </div>

    {/* Service 2 */}
    <div className="space-y-3">

      <h3 className="lowercase tracking-[0.2em] text-[11px] md:text-xs font-semibold text-neutral-500">
        interiors & greenscape
      </h3>

      <p className="text-[13px] md:text-sm text-neutral-600 leading-relaxed">
        Interior design and landscape concepts that create balanced,
        functional environments with natural elements and spatial
        harmony.
      </p>

    </div>

    {/* Service 3 */}
    <div className="space-y-3">

      <h3 className="lowercase tracking-[0.2em] text-[11px] md:text-xs font-semibold text-neutral-500">
        furniture design
      </h3>

      <p className="text-[13px] md:text-sm text-neutral-600 leading-relaxed">
        Custom furniture and design pieces developed through our
        furniture brand right furnitures, blending craftsmanship
        with contemporary design.
      </p>

    </div>

  </div>

</section>

      {/* ---------------- TEAM SECTION ---------------- */}

<section className="mx-auto max-w-7xl px-6 md:px-8 lg:px-6 pb-20 md:pb-24 lg:pb-32">

  {/* Heading */}
  <div className="mb-6 md:mb-8">

    <p className="text-[10px] md:text-xs tracking-[0.25em] text-neutral-400 lowercase">
      our team
    </p>

    <h2 className="text-xl md:text-2xl lg:text-3xl lowercase tracking-[0.18em] mt-1 md:mt-2">
      meet the minds
    </h2>

  </div>

  {/*
    Carousel on mobile/tablet, static grid on desktop.
    Padding lives ON the scroll track (with a matching negative margin
    to stay aligned with the section) so the last card gets real
    trailing space instead of being clipped at the container edge.
  */}
  <div
    className="
      flex gap-4 md:gap-5 overflow-x-scroll scrollbar-hide pb-3 md:pb-4
      snap-x snap-mandatory scroll-smooth
      px-6 md:px-8 -mx-6 md:-mx-8

      lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0 lg:mx-0 lg:pb-0
    "
  >

    {team.map((member, index) => (
      <div
        key={index}
        className="
          w-[160px] md:w-[200px] shrink-0 snap-start
          lg:w-auto lg:shrink lg:snap-align-none
        "
      >

        <div className="relative aspect-[3/4] overflow-hidden rounded-lg md:rounded-xl bg-neutral-100">

          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover grayscale"
          />

        </div>

        <div className="mt-3 md:mt-4">

          <p className="text-xs md:text-sm lowercase text-neutral-800">
            {member.name}
          </p>

          <p className="text-[11px] md:text-xs text-neutral-500 mt-1">
            {member.role}
          </p>

        </div>

      </div>
    ))}

  </div>

</section>

    </main>
  );
}