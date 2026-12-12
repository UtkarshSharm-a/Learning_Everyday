package com.demo.service;

import java.util.List;

import com.demo.entity.product;

public interface ProductService {
  
  product createProduct(product product);

  List<product> getAllProducts();
  product getProductById(Long id);
  product updateProduct(Long id, product product);
  void deleteProduct(Long id);

  
  
}
