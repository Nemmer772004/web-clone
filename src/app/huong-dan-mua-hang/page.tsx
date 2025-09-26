export default function ShoppingGuidePage() {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose max-w-4xl mx-auto">
          <h1 className="font-headline text-3xl sm:text-4xl font-bold mb-8">Hướng dẫn mua hàng</h1>
  
          <p>
            Chào mừng bạn đến với ActiveStyle! Để mua sắm thuận tiện và nhanh chóng, bạn có thể làm theo các bước dưới đây:
          </p>
  
          <h2 className="font-headline text-2xl font-semibold mt-8 mb-4">Bước 1: Tìm kiếm sản phẩm</h2>
          <p>
            Bạn có thể tìm sản phẩm theo 2 cách:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Gõ tên hoặc từ khóa sản phẩm vào ô tìm kiếm ở đầu trang.</li>
            <li>Tìm theo danh mục sản phẩm (Nam, Nữ, Trẻ em, Sale...) trên thanh menu.</li>
          </ul>
  
          <h2 className="font-headline text-2xl font-semibold mt-8 mb-4">Bước 2: Chọn sản phẩm và thêm vào giỏ hàng</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Khi đã tìm được sản phẩm ưng ý, bạn vui lòng chọn các tùy chọn như <strong>Kích cỡ (Size)</strong>, <strong>Màu sắc</strong>.</li>
            <li>Nhấn vào nút <strong>"Thêm vào giỏ hàng"</strong>.</li>
            <li>Bạn có thể tiếp tục mua sắm các sản phẩm khác hoặc tiến hành thanh toán.</li>
          </ul>
  
          <h2 className="font-headline text-2xl font-semibold mt-8 mb-4">Bước 3: Kiểm tra giỏ hàng và tiến hành đặt hàng</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Nhấp vào biểu tượng giỏ hàng ở góc trên bên phải màn hình để xem các sản phẩm đã chọn.</li>
            <li>Tại trang giỏ hàng, bạn có thể điều chỉnh số lượng sản phẩm hoặc xóa sản phẩm nếu không muốn mua.</li>
            <li>Khi đã chắc chắn, nhấn nút <strong>"Tiến hành thanh toán"</strong>.</li>
          </ul>
  
          <h2 className="font-headline text-2xl font-semibold mt-8 mb-4">Bước 4: Điền thông tin giao hàng và chọn phương thức thanh toán</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Điền đầy đủ và chính xác thông tin giao hàng: Họ tên, số điện thoại, địa chỉ email, địa chỉ nhận hàng.</li>
            <li>Chọn phương thức thanh toán phù hợp: Thanh toán khi nhận hàng (COD) hoặc Thanh toán qua thẻ/ví điện tử.</li>
          </ul>
  
          <h2 className="font-headline text-2xl font-semibold mt-8 mb-4">Bước 5: Hoàn tất đơn hàng</h2>
          <p>
            Sau khi kiểm tra lại toàn bộ thông tin đơn hàng, nhấn nút <strong>"Hoàn tất đặt hàng"</strong>. Hệ thống sẽ gửi một email xác nhận đơn hàng đến địa chỉ email bạn đã cung cấp.
          </p>
  
          <p className="mt-8">
            Cảm ơn bạn đã mua sắm tại ActiveStyle!
          </p>
        </div>
      </div>
    );
  }
  