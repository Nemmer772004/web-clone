'use client';
import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { usePlaceholderImages } from '@/hooks/use-placeholder-image';
import Autoplay from "embla-carousel-autoplay";

const heroSlides = [
  {
    imageId: 'hero-1',
    headline: 'Tăng Tốc Đam Mê',
    subheadline: 'Khám phá bộ sưu tập giày chạy bộ mới nhất.',
    cta: 'Mua Ngay',
    link: '/san-pham/nam',
  },
  {
    imageId: 'hero-2',
    headline: 'Phong Cách & Hiệu Suất',
    subheadline: 'Trang phục thể thao dành cho mọi hoạt động.',
    cta: 'Khám Phá',
    link: '/san-pham/nu',
  },
  {
    imageId: 'hero-3',
    headline: 'Năng Lượng Bền Bỉ',
    subheadline: 'Tìm sự cân bằng với bộ sưu tập Yoga của chúng tôi.',
    cta: 'Xem Bộ Sưu Tập',
    link: '/san-pham/bo-suu-tap',
  },
];

export function HeroSection() {
  const imageIds = useMemo(() => heroSlides.map((slide) => slide.imageId), []);
  const imageMap = usePlaceholderImages(imageIds);

  return (
    <section className="w-full">
      <Carousel 
        opts={{ loop: true }}
        plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
        className="relative"
      >
        <CarouselContent>
          {heroSlides.map((slide, index) => {
            const image = imageMap.get(slide.imageId);
            return (
              <CarouselItem key={index}>
                <div className="relative h-[60vh] md:h-[80vh] w-full">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      priority={index === 0}
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                    <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-extrabold drop-shadow-lg">
                      {slide.headline}
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow-md">
                      {slide.subheadline}
                    </p>
                    <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg px-8 py-6 rounded-full">
                      <Link href={slide.link}>{slide.cta}</Link>
                    </Button>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:inline-flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:inline-flex" />
      </Carousel>
    </section>
  );
}
