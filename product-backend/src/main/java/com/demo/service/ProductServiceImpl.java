package com.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.demo.entity.product;
import com.demo.repository.ProductRepository;

@Service
public class ProductServiceImpl implements ProductService {
  private final ProductRepository productRepository;

  public ProductServiceImpl(ProductRepository productRepository) {
    this.productRepository = productRepository;
  }
  
  @Override
  public product createProduct(product products) {
    return productRepository.save(products);
  }
  
  @Override
  public List<product> getAllProducts() {
    return productRepository.findAll();
  }

  @Override
  public product getProductById(Long id) {
    return productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
  }

  @Override
  public product updateProduct(Long id, product products){
    product existingProduct = productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    existingProduct.setName(products.getName());
    existingProduct.setDescription(products.getDescription());
    existingProduct.setPrice(products.getPrice());
    return productRepository.save(existingProduct);
  } 

  @Override
  public void deleteProduct(Long id) {
    productRepository.deleteById(id);
  }
  
}
