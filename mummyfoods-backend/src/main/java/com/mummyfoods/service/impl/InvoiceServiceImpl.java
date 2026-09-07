package com.mummyfoods.service.impl;

import org.springframework.stereotype.Service;

import com.lowagie.text.Image;
import com.mummyfoods.entity.Order;
import com.mummyfoods.repository.OrderRepository;
import com.mummyfoods.service.InvoiceService;
import java.io.ByteArrayOutputStream;
import com.mummyfoods.entity.Payment;
import com.mummyfoods.repository.PaymentRepository;
import com.lowagie.text.Rectangle;
import java.awt.Color;
import com.lowagie.text.Document;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Element;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.Phrase;
import com.mummyfoods.entity.OrderItem;

@Service
public class InvoiceServiceImpl implements InvoiceService {

	private final OrderRepository orderRepository;
	private final PaymentRepository paymentRepository;
	public InvoiceServiceImpl(OrderRepository orderRepository,
            PaymentRepository paymentRepository) {

this.orderRepository = orderRepository;
this.paymentRepository = paymentRepository;
}

    @Override
    public byte[] generateInvoice(Long orderId) throws Exception {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        Payment payment = paymentRepository.findByOrder(order).orElse(null);

        System.out.println("Transaction ID = " + payment.getRazorpayPaymentId());
        
            
        // PDF generation next step
     

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

        Document document = new Document();

        PdfWriter.getInstance(document, outputStream);

        document.open();
        Image logo = Image.getInstance(
                getClass().getResource("/static/images/logo.png"));

        logo.scaleToFit(120, 120);
        logo.setAlignment(Image.ALIGN_CENTER);

        document.add(logo);
        document.add(new Paragraph(" "));
        
        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 22);
        Font headingFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14);
        Font normalFont = FontFactory.getFont(FontFactory.HELVETICA, 11);
        Font boldFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 11);
        
        
        
        
        PdfPTable headerTable = new PdfPTable(1);
        headerTable.setWidthPercentage(100);

        PdfPCell headerCell = new PdfPCell(new Phrase("MUMMYFOODS", titleFont));

        headerCell.setHorizontalAlignment(Element.ALIGN_CENTER);
        headerCell.setVerticalAlignment(Element.ALIGN_MIDDLE);

        headerCell.setBackgroundColor(new Color(255, 102, 0));   // Orange
        headerCell.setBorder(Rectangle.NO_BORDER);
        headerCell.setPadding(15);

        headerTable.addCell(headerCell);

        document.add(headerTable);
       

        Paragraph subTitle = new Paragraph("FOOD DELIVERY INVOICE", headingFont);
        subTitle.setAlignment(Element.ALIGN_CENTER);
        document.add(subTitle);
        Paragraph company = new Paragraph(
                "MummyFoods Pvt. Ltd.\n"
              + "Delhi, India\n"
              + "Email : mummyfoodsapp@gmail.com\n"
              + "Phone : +91-9582148293",
              normalFont);

        company.setAlignment(Element.ALIGN_CENTER);

        document.add(company);

        document.add(new Paragraph(" "));
        
        document.add(new Paragraph(" "));
        document.add(new Paragraph(" "));
        document.add(new Paragraph("Invoice No : INV-" + order.getId()));
        document.add(new Paragraph("Invoice Date : " + java.time.LocalDate.now()));
        document.add(new Paragraph(" "));
        document.add(new Paragraph("CUSTOMER DETAILS"));
        document.add(new Paragraph("----------------------------------------"));

        document.add(new Paragraph("Customer Name : " + order.getUser().getFullName()));
        document.add(new Paragraph("Email         : " + order.getUser().getEmail()));
        document.add(new Paragraph("Phone         : " + order.getUser().getPhone()));

        document.add(new Paragraph(" "));
        document.add(new Paragraph("ORDER DETAILS"));
        document.add(new Paragraph("----------------------------------------"));
        PdfPTable table = new PdfPTable(4);

        table.setWidthPercentage(100);

        table.setWidths(new float[] {5, 1, 2, 2});

        PdfPCell cell;

        cell = new PdfPCell(new Phrase("Food Item", boldFont));
        cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        cell.setPadding(8);
        table.addCell(cell);

        cell = new PdfPCell(new Phrase("Qty", boldFont));
        cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        cell.setPadding(8);
        table.addCell(cell);

        cell = new PdfPCell(new Phrase("Price", boldFont));
        cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        cell.setPadding(8);
        table.addCell(cell);

        cell = new PdfPCell(new Phrase("Total", boldFont));
        cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        cell.setPadding(8);
        table.addCell(cell);

        for (OrderItem item : order.getOrderItems()) {
        	cell = new PdfPCell(new Phrase(item.getFoodItem().getName(), normalFont));
        	cell.setPadding(6);
        	table.addCell(cell);

        	cell = new PdfPCell(new Phrase(item.getQuantity().toString(), normalFont));
        	cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        	cell.setPadding(6);
        	table.addCell(cell);

        	cell = new PdfPCell(new Phrase("₹" + item.getPrice(), normalFont));
        	cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        	cell.setPadding(6);
        	table.addCell(cell);

        	cell = new PdfPCell(new Phrase("₹" + item.getTotalPrice(), normalFont));
        	cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        	cell.setPadding(6);
        	table.addCell(cell);
        }

        document.add(table);
        document.add(new Paragraph(" "));

        document.add(new Paragraph("----------------------------------------"));

        document.add(new Paragraph("----------------------------------------", boldFont));

        document.add(new Paragraph("PAYMENT INFORMATION", headingFont));

        document.add(new Paragraph("----------------------------------------", boldFont));

        document.add(new Paragraph("Payment Method : Razorpay", normalFont));

        String transactionId = "N/A";

        if (payment != null) {

            if (payment.getRazorpayPaymentId() != null) {
                transactionId = payment.getRazorpayPaymentId();
            } else {
                transactionId = payment.getRazorpayOrderId();
            }

            document.add(new Paragraph(
                    "Transaction ID : " + transactionId,
                    normalFont));

            document.add(new Paragraph(
                    "Payment Status : " + payment.getStatus(),
                    normalFont));
        }

       

        document.add(new Paragraph("Grand Total : ₹" + order.getTotalAmount(), boldFont));

        document.add(new Paragraph("----------------------------------------", boldFont));

        document.add(new Paragraph("----------------------------------------"));

        document.add(new Paragraph(" "));

        document.add(new Paragraph("Thank you for ordering with MummyFoods ❤️"));

        document.add(new Paragraph("Visit Again!"));

        document.add(new Paragraph("Email : mummyfoodsapp@gmail.com"));

        document.add(new Paragraph(" "));
   
        document.close();

        return outputStream.toByteArray();
        
    }
}