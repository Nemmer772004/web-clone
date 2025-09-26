import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from '@/components/ui/accordion';
  
  const faqItems = [
    {
      question: 'Làm thế nào để chọn đúng size quần áo/giày dép?',
      answer: 'Trên mỗi trang sản phẩm, chúng tôi có cung cấp bảng quy đổi kích thước chi tiết. Bạn có thể đo số đo cơ thể (vòng ngực, eo, hông) hoặc chiều dài bàn chân và đối chiếu với bảng để chọn size phù hợp nhất. Nếu vẫn phân vân, đừng ngần ngại liên hệ đội ngũ CSKH để được tư vấn.',
    },
    {
      question: 'ActiveStyle có giao hàng toàn quốc không? Phí vận chuyển là bao nhiêu?',
      answer: 'Có, chúng tôi giao hàng trên toàn quốc. Phí vận chuyển đồng giá 30.000đ cho tất cả các đơn hàng. Đặc biệt, chúng tôi miễn phí vận chuyển cho các đơn hàng có giá trị từ 2.000.000đ trở lên.',
    },
    {
      question: 'Thời gian giao hàng dự kiến là bao lâu?',
      answer: 'Thời gian giao hàng dự kiến từ 2-4 ngày làm việc đối với khu vực nội thành TP.HCM và Hà Nội, và từ 4-7 ngày làm việc đối với các tỉnh thành khác (không tính thứ Bảy, Chủ Nhật và ngày lễ).',
    },
    {
      question: 'Tôi có thể kiểm tra tình trạng đơn hàng của mình ở đâu?',
      answer: 'Sau khi đặt hàng thành công, bạn sẽ nhận được một email xác nhận có chứa mã vận đơn. Bạn có thể sử dụng mã này để theo dõi hành trình đơn hàng trên website của đối tác vận chuyển của chúng tôi.',
    },
    {
      question: 'Chính sách đổi trả sản phẩm như thế nào?',
      answer: 'Chúng tôi hỗ trợ đổi trả trong vòng 30 ngày kể từ ngày nhận hàng cho các sản phẩm chưa qua sử dụng, còn nguyên tem mác. Vui lòng tham khảo trang "Chính sách đổi trả" để biết thêm chi tiết về quy trình và điều kiện áp dụng.',
    },
  ];
  
  export default function FAQPage() {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-headline text-3xl sm:text-4xl font-bold mb-8 text-center">Câu hỏi thường gặp (FAQ)</h1>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="font-headline text-lg text-left">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    );
  }
  