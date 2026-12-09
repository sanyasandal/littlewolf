// Little Wolf product archetype — variant pills switch the price and the selected variant id
// client-side (no backend; Add to cart posts to Shopify at delivery — dynamic-features row 1/2).
const form = document.querySelector('.product-form');
if (form) {
  const price = form.querySelector('.price');
  const id = form.querySelector('input[name="id"]');
  form.querySelectorAll('.variant-pills input').forEach((input) => input.addEventListener('change', () => {
    price.querySelector('.money').textContent = input.dataset.price;
    id.value = input.dataset.variant;
  }));
}
