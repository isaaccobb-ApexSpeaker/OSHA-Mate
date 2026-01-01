import { getUncachableStripeClient } from './stripeClient';

async function addAnnualPrices() {
  const stripe = await getUncachableStripeClient();

  console.log('Adding annual pricing options...\n');

  const products = await stripe.products.list({ active: true });

  for (const product of products.data) {
    const existingPrices = await stripe.prices.list({ 
      product: product.id, 
      active: true 
    });

    const hasAnnualPrice = existingPrices.data.some(
      p => p.recurring?.interval === 'year'
    );

    if (hasAnnualPrice) {
      console.log(`${product.name} already has annual pricing, skipping...`);
      continue;
    }

    const monthlyPrice = existingPrices.data.find(
      p => p.recurring?.interval === 'month'
    );

    if (!monthlyPrice) {
      console.log(`${product.name} has no monthly price, skipping...`);
      continue;
    }

    const monthlyAmount = monthlyPrice.unit_amount || 0;
    const annualAmount = monthlyAmount * 10;

    const annualPrice = await stripe.prices.create({
      product: product.id,
      unit_amount: annualAmount,
      currency: 'usd',
      recurring: { interval: 'year' },
      metadata: {
        ...monthlyPrice.metadata,
        billing: 'annual',
      },
    });

    console.log(`✓ Added annual price for ${product.name}`);
    console.log(`  Price ID: ${annualPrice.id}`);
    console.log(`  Price: $${annualAmount / 100}/year (2 months free)\n`);
  }

  console.log('✅ Annual pricing added successfully!');
}

addAnnualPrices()
  .then(() => {
    console.log('Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error adding annual prices:', error);
    process.exit(1);
  });
