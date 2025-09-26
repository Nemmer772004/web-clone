import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const footerLinks = [
  {
    title: 'Hỗ trợ',
    links: [
      { label: 'Chính sách đổi trả', href: '/chinh-sach-doi-tra' },
      { label: 'Hướng dẫn mua hàng', href: '/huong-dan-mua-hang' },
      { label: 'Câu hỏi thường gặp (FAQ)', href: '/faq' },
      { label: 'Liên hệ', href: '/lien-he' },
    ],
  },
  {
    title: 'Danh mục',
    links: [
      { label: 'Nam', href: '/san-pham/nam' },
      { label: 'Nữ', href: '/san-pham/nu' },
      { label: 'Trẻ em', href: '/san-pham/tre-em' },
      { label: 'Sale', href: '/san-pham/sale' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Mobile Footer */}
        <div className="lg:hidden">
          <Accordion type="single" collapsible className="w-full">
            {footerLinks.map((section, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="font-headline text-lg">{section.title}</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-4 mt-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link href={link.href} className="text-muted-foreground hover:text-primary">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
             <AccordionItem value="item-about">
                <AccordionTrigger className="font-headline text-lg">Về ActiveStyle</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground mt-2">
                    Mang đến những sản phẩm thể thao hiệu suất cao với thiết kế hiện đại, năng động.
                  </p>
                </AccordionContent>
              </AccordionItem>
          </Accordion>
        </div>

        {/* Desktop Footer */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-muted-foreground">
              Mang đến những sản phẩm thể thao hiệu suất cao với thiết kế hiện đại, năng động.
            </p>
          </div>
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="font-headline font-semibold tracking-wider uppercase">{section.title}</h3>
              <ul className="mt-4 space-y-4">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link href={link.href} className="text-muted-foreground hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
           <div>
              <h3 className="font-headline font-semibold tracking-wider uppercase">Kết nối với chúng tôi</h3>
              <div className="flex mt-4 space-x-6">
                <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Youtube /></Link>
              </div>
           </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ActiveStyle Store. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
             <Link href="#" className="hover:text-primary">Điều khoản dịch vụ</Link>
             <Link href="#" className="hover:text-primary">Chính sách bảo mật</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
