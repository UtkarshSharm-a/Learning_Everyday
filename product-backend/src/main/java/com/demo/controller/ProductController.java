package com.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.demo.entity.product;
import com.demo.service.ProductService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/products")
public class ProductController {

  private final ProductService productService;

  public ProductController(ProductService productService) {
    this.productService = productService;
  } 

  @PostMapping
  public product createProduct(@RequestBody product products) {
    return productService.createProduct(products);
  }

  @GetMapping
  public List<product> getAllProducts(){
    return productService.getAllProducts();
  }

  @GetMapping("/{id}")
  public product getproductById(@PathVariable Long id){
    return productService.getProductById(id);
  }

  @PutMapping("/{id}")
  public product updateProduct(@PathVariable Long id, @RequestBody product products){
    return productService.updateProduct(id, products);
  }

  @DeleteMapping("/{id}")
  public String deleteProduct(@PathVariable Long id){
    productService.deleteProduct(id);
    return "Product deleted successfully with id: " + id;
  }

}  

  

