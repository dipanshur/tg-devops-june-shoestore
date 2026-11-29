<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<% String pageTitle = "Good shoes. Great days."; String activePage = "home"; %>
<%@ include file="WEB-INF/includes/header.jspf" %>
<main id="main-content">
  <section class="hero container" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow"><span class="little-star" aria-hidden="true">✳</span> A fresh perspective on everyday footwear</p>
      <h1 id="hero-title">Good shoes.<br>Great <em>days.</em></h1>
      <p class="hero-description">For the early starts, the late finishes, and everything in between. Find a pair that moves with you.</p>
      <div class="hero-actions"><a class="button" href="shop.jsp">Find your pair</a><span>Made for your kind of everyday.</span></div>
      <div class="hero-bottom"><span class="small-label">YOUR NEXT CHAPTER STARTS HERE</span><span class="round-mark" aria-hidden="true">s.</span></div>
    </div>
    <div class="hero-visual">
      <img src="assets/images/motion-white.jpg" alt="White and orange sneaker suspended against a soft grey background" width="1200" height="1500" fetchpriority="high">
      <span class="hero-tag">THE EVERYDAY EDIT</span>
      <div class="hero-image-caption"><div><span class="small-label">A LITTLE COLOR. A LOT OF CHARACTER.</span><strong>Meet the Motion One.</strong></div><a href="product.jsp?id=motion-one" class="circle-link" aria-label="Explore the Motion One sneaker"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></a></div>
    </div>
  </section>
  <div class="benefit-strip"><div class="container benefit-inner"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v11H3zM14 10h4l3 4v3h-7M7 17v2m10-2v2"/></svg>Free shipping over ₹5,000</span><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/></svg>14-day easy returns</span><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 4v6c0 5-8 8-8 8s-8-3-8-8V7zM8 12l3 3 5-6"/></svg>A good fit for every day</span></div></div>
  <section class="section container" aria-labelledby="favorites-title">
    <div class="section-heading"><div><p class="eyebrow">THE GOOD STUFF</p><h2 id="favorites-title">Your next rotation.</h2></div><a class="text-link" href="shop.jsp">Shop all shoes <span class="link-count">06</span></a></div>
    <div class="product-grid home-grid" id="featured-products"></div>
  </section>
  <section class="edit-banner container" aria-labelledby="edit-title">
    <div class="edit-photo"><img src="assets/images/weekend-white.jpg" alt="Burgundy canvas sneaker with a white stripe against a golden yellow background" width="1200" height="1200" loading="lazy"><span class="image-stamp">OFF-DUTY.<br>ON POINT.</span></div>
    <div class="edit-copy"><p class="eyebrow">THE WEEKEND CLUB</p><h2 id="edit-title">Less agenda.<br>More adventure.</h2><p>Slow mornings. Unplanned detours. Your favorite coffee spot. Meet the shoes that go wherever the day takes you.</p><a class="button button-light" href="shop.jsp?category=everyday">Explore everyday shoes</a><span class="edit-asterisk" aria-hidden="true">✳</span></div>
  </section>
  <section class="section container story-teaser"><p class="eyebrow">A SMALL STORE. A SIMPLE IDEA.</p><h2>Life feels better<br>in a pair you love.</h2><div><p>We believe getting dressed should be the easy part. SOLE brings together a considered edit of everyday favorites, so you can spend less time searching and more time out there.</p><a class="text-link" href="about.jsp">Get to know SOLE</a></div></section>
</main>
<%@ include file="WEB-INF/includes/footer.jspf" %>
