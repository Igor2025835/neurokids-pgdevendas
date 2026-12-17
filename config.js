// Checkouts oficiais por plano. Os parâmetros de campanha são acrescentados
// aos links sem substituir off, checkoutMode ou os IDs do rastreamento.
window.offerDestinations = Object.freeze({
  base: 'https://pay.hotmart.com/E108965412J?off=0oxq4lo3&checkoutMode=10',
  completo: 'https://pay.hotmart.com/E108965412J?off=0iat0ozt&checkoutMode=10'
});
window.getOfferDestination = plan => window.offerDestinations[plan === 'completo' ? 'completo' : 'base'];
window.setOfferPlan = (link, plan) => {
  if (link?.tagName !== 'A') return;
  const destination = new URL(window.getOfferDestination(plan));
  try {
    const current = new URL(link.href);
    if (current.origin === destination.origin) current.searchParams.forEach((value, key) => {
      if (!destination.searchParams.has(key)) destination.searchParams.set(key, value);
    });
  } catch {}
  link.href = destination.href;
  window.copyPageParams?.(link);
};
// Compatibilidade com a versão alternativa, que começa no plano completo.
window.offerDestination = window.offerDestinations.completo;
