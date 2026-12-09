// Blog comment form — posts to the Shopify blog comments endpoint (interim tier; dynamic-features
// row 14, owner D5). The article handle comes from the widget link (?article=…).
const SHOP = 'https://little-wolf-coffee-roasters.myshopify.com';

export default function decorate(widget) {
  const form = widget.querySelector('form');
  const { article } = widget.dataset;
  if (form && article) form.action = `${SHOP}/blogs/blog/${article}/comments#comment_form`;
}
