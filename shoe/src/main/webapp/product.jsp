<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<% String pageTitle = "Your next favorite pair"; String activePage = "product"; %>
<%@ include file="WEB-INF/includes/header.jspf" %>
<main id="main-content" class="container product-main">
  <div class="breadcrumb"><a href="index.jsp">Home</a><span>/</span><a href="shop.jsp">Shop</a><span>/</span><span id="product-breadcrumb">Your next pair</span></div>
  <div id="product-detail"></div>
  <section class="section" id="related-section" aria-labelledby="related-title"><div class="section-heading"><div><p class="eyebrow">KEEP A GOOD THING GOING</p><h2 id="related-title">Also in the rotation.</h2></div><a class="text-link" href="shop.jsp">Explore the collection</a></div><div class="product-grid related-grid" id="related-products"></div></section>
</main>
<%@ include file="WEB-INF/includes/footer.jspf" %>
