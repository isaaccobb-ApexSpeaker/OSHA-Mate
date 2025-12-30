import { getUncachableStripeClient } from './stripeClient';

async function seedProducts() {
  const stripe = await getUncachableStripeClient();

  console.log('🌱 Seeding Stripe products...\n');

  // Check if products already exist
  const existingProducts = await stripe.products.search({ 
    query: "active:'true'" 
  });

  if (existingProducts.data.length > 0) {
    console.log('⚠️  Products already exist:');
    existingProducts.data.forEach(p => {
      console.log(`  - ${p.name} (${p.id})`);
    });
    console.log('\nSkipping product creation. Delete existing products first if you want to recreate them.\n');
    return;
  }

  // Create Single Site plan
  console.log('Creating Single Site plan...');
  const singleSiteProduct = await stripe.products.create({
    name: 'Single Site',
    description: 'Perfect for owner-operators. Weekly safety meeting minutes delivered every Monday.',
    metadata: {
      planType: 'single-site',
      recipients: '1',
      features: 'Weekly PDF Minutes, OSHA Topic Database',
    },
  });

  const singleSitePrice = await stripe.prices.create({
    product: singleSiteProduct.id,
    unit_amount: 9900, // $99.00
    currency: 'usd',
    recurring: { interval: 'month' },
    metadata: {
      planType: 'single-site',
    },
  });

  console.log(`✓ Created: ${singleSiteProduct.name}`);
  console.log(`  Product ID: ${singleSiteProduct.id}`);
  console.log(`  Price ID: ${singleSitePrice.id}`);
  console.log(`  Price: $${singleSitePrice.unit_amount / 100}/month\n`);

  // Create Multi-Crew plan
  console.log('Creating Multi-Crew plan...');
  const multiCrewProduct = await stripe.products.create({
    name: 'Multi-Crew',
    description: 'For growing teams. Send minutes to up to 3 recipients with priority delivery.',
    metadata: {
      planType: 'multi-crew',
      recipients: '3',
      features: 'Everything in Single, Up to 3 Recipients, Priority 6 AM Delivery, Archive Access',
      recommended: 'true',
    },
  });

  const multiCrewPrice = await stripe.prices.create({
    product: multiCrewProduct.id,
    unit_amount: 14900, // $149.00
    currency: 'usd',
    recurring: { interval: 'month' },
    metadata: {
      planType: 'multi-crew',
    },
  });

  console.log(`✓ Created: ${multiCrewProduct.name}`);
  console.log(`  Product ID: ${multiCrewProduct.id}`);
  console.log(`  Price ID: ${multiCrewPrice.id}`);
  console.log(`  Price: $${multiCrewPrice.unit_amount / 100}/month\n`);

  console.log('✅ All products created successfully!');
  console.log('\nProducts will be automatically synced to your database via webhooks.');
  console.log('You can view them at: /api/products\n');
}

// Run the seed script
seedProducts()
  .then(() => {
    console.log('Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error seeding products:', error);
    process.exit(1);
  });
