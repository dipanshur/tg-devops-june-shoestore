<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<% String pageTitle = "Find your pair"; String activePage = "shop"; %>
<%@ include file="WEB-INF/includes/header.jspf" %>
<main id="main-content" class="container shop-main">
  <div class="breadcrumb"><a href="index.jsp">Home</a><span>/</span><span>Shop</span></div>
  <div class="shop-heading"><div><p class="eyebrow">A PAIR FOR EVERY PLAN - Test</p><h1 id="collection-title">The collection.</h1><p>Your everyday favorites. Your next great find.</p></div><span class="collection-mark" aria-hidden="true">✳</span></div>
  <div class="shop-tools"><div class="filter-tabs" role="group" aria-label="Filter by shoe category"><button type="button" data-category="all" aria-pressed="true">All shoes</button><button type="button" data-category="everyday" aria-pressed="false">Everyday</button><button type="button" data-category="running" aria-pressed="false">Running</button><button type="button" data-category="court" aria-pressed="false">Court</button></div><label class="search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="product-search" type="search" placeholder="Find your favorite…" aria-label="Search shoes"></label></div>
  <div class="results-bar"><p id="result-count" role="status" aria-live="polite"></p><label for="product-sort">Sort by <select id="product-sort"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A–Z</option></select></label></div>
  <div class="product-grid shop-grid" id="shop-products"></div>
  <div class="empty-state" id="no-results" hidden><span class="empty-symbol" aria-hidden="true">⌕</span><h2>No pairs found.</h2><p>Try another search or give a different style a go.</p><button class="button" id="reset-filters" type="button">Clear filters</button></div>
  <div class="shop-end"><span aria-hidden="true">✳</span><p>Great days start from the ground up.</p><a class="text-link" href="contact.jsp#size-guide">Find your fit</a></div>
</main>
<%@ include file="WEB-INF/includes/footer.jspf" %>
