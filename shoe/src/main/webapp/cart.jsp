<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<% String pageTitle = "Your shopping bag"; String activePage = "cart"; %>
<%@ include file="WEB-INF/includes/header.jspf" %>
<main id="main-content" class="container cart-main">
  <div class="breadcrumb"><a href="index.jsp">Home</a><span>/</span><span>Your bag</span></div>
  <div class="page-heading"><p class="eyebrow">GOOD CHOICES, ALL ROUND</p><h1>Your bag<span class="heading-dot">.</span></h1><p>One step closer to your new favorites.</p></div>
  <div id="cart-content"></div>
  <dialog id="checkout-dialog" class="store-dialog" aria-labelledby="checkout-title"><button class="dialog-close icon-button" type="button" data-close-dialog aria-label="Close checkout">×</button><p class="eyebrow">THE LAST LITTLE STEP</p><h2 id="checkout-title">Try a demo checkout.</h2><p>This is a sample store. No payment is collected, and no order will be placed or shipped.</p><div id="checkout-summary" class="checkout-summary"></div><button class="button button-full" id="confirm-demo" type="button">Complete demo order</button><p class="fine-print">Completing the demo clears your bag on this browser.</p></dialog>
</main>
<%@ include file="WEB-INF/includes/footer.jspf" %>
