package com.examly.springapp.controller;

import com.examly.springapp.model.Order;
import com.examly.springapp.model.OrderItem;
import com.examly.springapp.model.Product;
import com.examly.springapp.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    @Autowired
    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }
  @GetMapping("/")
  public String home()
  {
    return "backendworking";
  }

    @PostMapping
    public ResponseEntity<?> createOrder(@Valid @RequestBody OrderRequest orderRequest, BindingResult bindingResult) {
        try {
            Order order = new Order();
            order.setCustomerName(orderRequest.customerName);
            order.setCustomerEmail(orderRequest.customerEmail);

            List<OrderItem> items = new ArrayList<>();
            for (OrderItemRequest itemReq : orderRequest.orderItems) {
                if (itemReq.product == null || itemReq.product.id == null) {
                    throw new RuntimeException("Product ID is required for order item");
                }
                Product product = new Product();
                product.setId(itemReq.product.id);
                OrderItem item = new OrderItem();
                item.setProduct(product);
                item.setQuantity(itemReq.quantity);
                items.add(item);
            }

            order.setOrderItems(items);
            Order createdOrder = orderService.createOrder(order);
            return ResponseEntity.status(HttpStatus.CREATED).body(new OrderResponse(createdOrder));
        } catch (RuntimeException ex) {
            Map<String, String> error = new HashMap<>();
            error.put("message", ex.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    
    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable Long id) {
        Optional<Order> order = orderService.getOrderById(id);
        if (order.isPresent()) {
            return ResponseEntity.ok(new OrderResponse(order.get()));
        } else {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Order not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    // Request and Response DTOs

    static class OrderRequest {
        public String customerName;
        public String customerEmail;
        public List<OrderItemRequest> orderItems;
    }

    static class OrderItemRequest {
        public ProductRef product;
        public int quantity;
    }

    static class ProductRef {
        public Long id;
    }

    static class OrderResponse {
        public Long id;
        public String customerName;
        public String customerEmail;
        public LocalDateTime orderDate;
        public String status;
        public Double totalAmount;
        public List<OrderItemResponse> orderItems; // Renamed to match test

        public OrderResponse(Order order) {
            this.id = order.getId();
            this.customerName = order.getCustomerName();
            this.customerEmail = order.getCustomerEmail();
            this.orderDate = order.getOrderDate();
            this.status = order.getStatus();
            this.totalAmount = order.getTotalAmount();
            this.orderItems = order.getOrderItems().stream()
                    .map(OrderItemResponse::new)
                    .collect(Collectors.toList());
        }
    }

    static class OrderItemResponse {
        public String productName;
        public int quantity;
        public double subtotal;

        public OrderItemResponse(OrderItem item) {
            this.productName = item.getProduct().getName();
            this.quantity = item.getQuantity();
            this.subtotal = item.getSubtotal();
        }
    }
}
