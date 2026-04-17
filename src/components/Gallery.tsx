import { useScrollAnimation } from '../hooks/useScrollAnimation';

const images = [
  {
    src: 'image1.png',
    alt: 'Classical dancer in performance',
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'costumeDetail.png',
    alt: 'Dance costume detail',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'image3.png',
    alt: 'Stage performance',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'costumeFullView.png',
    alt: 'Traditional jewelry close-up',
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'jewellery.png',
    alt: 'Dance costume full view',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'stagePerformance.png',
    alt: 'Performer on stage',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'pose.png',
    alt: 'Classical dance pose',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'image2.png',
    alt: 'Dance academy performance',
    span: 'col-span-1 row-span-1',
  },
];

export default function Gallery() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="gallery"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-20 sm:py-28 bg-white section-hidden ${isVisible ? 'section-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#F20F13] text-sm font-sans font-semibold tracking-[0.25em] uppercase mb-3">
            Our Collection
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            A Glimpse of{' '}
            <span className="text-[#F20F13]">Our Artistry</span>
          </h2>
          <p className="text-gray-500 font-sans text-base sm:text-lg max-w-xl mx-auto">
            From vibrant Bharatanatyam costumes to exquisite temple jewelry —
            every piece tells a story.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[220px] md:auto-rows-[200px] gap-4">
          {images.map((image, i) => (
            <div
              key={i}
              className={`gallery-item relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-400 cursor-pointer ${
                i === 0 ? 'row-span-2' : ''
              } ${i === 3 ? 'row-span-2' : ''}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-sans text-sm font-medium">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#F20F13] text-[#F20F13] font-semibold text-sm rounded-full hover:bg-[#F20F13] hover:text-white transition-all duration-300"
          >
            View Full Collection
          </a>
        </div>
      </div>
    </section>
  );
}
