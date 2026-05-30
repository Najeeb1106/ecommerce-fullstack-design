/**
 * ShopHub API Integration & Functional Tests
 * Run with: node test_api.js
 */

const BASE_URL = 'http://localhost:5000/api';

// Simple ANSI color helpers for nice console reports
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m'
};

const printHeader = (title) => {
  console.log(`\n${colors.bright}${colors.cyan}================================================================================${colors.reset}`);
  console.log(`${colors.bright}${colors.cyan}  ${title.toUpperCase()}${colors.reset}`);
  console.log(`${colors.bright}${colors.cyan}================================================================================${colors.reset}`);
};

const printTestResult = (name, success, errorMsg = '') => {
  if (success) {
    console.log(`  ${colors.green}✔ PASS:${colors.reset} ${name}`);
  } else {
    console.log(`  ${colors.red}✘ FAIL:${colors.reset} ${name} ${errorMsg ? `(${colors.yellow}${errorMsg}${colors.red})` : ''}`);
  }
};

async function runTests() {
  printHeader('ShopHub API - Initiating Test Suite');
  
  let testsCount = 0;
  let passedCount = 0;
  
  const test = async (name, testFn) => {
    testsCount++;
    try {
      await testFn();
      passedCount++;
      printTestResult(name, true);
    } catch (err) {
      printTestResult(name, false, err.message);
    }
  };

  // Test variables for state sharing between tests
  let authToken = null;
  let testUserId = null;
  let firstProductId = null;
  const testUserEmail = `tester_${Math.floor(Math.random() * 1000000)}@shophub.com`;
  const testUserPassword = 'SecurePassword123!';

  // 1. Health Check
  await test('Health Check Endpoint (/health)', async () => {
    const res = await fetch(`${BASE_URL}/health`);
    if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
    const data = await res.json();
    if (!data.success) throw new Error('Response success flag is false');
    if (!data.message.includes('running')) throw new Error('Invalid health message');
  });

  // 2. User Registration
  await test('User Registration Endpoint (/auth/register)', async () => {
    const payload = {
      name: 'Integration Tester',
      email: testUserEmail,
      password: testUserPassword
    };
    
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP Error ${res.status}`);
    if (!data.success) throw new Error('Registration success flag is false');
    if (!data.data?.token) throw new Error('Registration did not return a JWT token');
    if (!data.data?._id && !data.data?.id) throw new Error('Registration did not return user details');
    
    authToken = data.data.token;
    testUserId = data.data._id || data.data.id;
  });

  // 3. User Login
  await test('User Login Endpoint (/auth/login)', async () => {
    const payload = {
      email: testUserEmail,
      password: testUserPassword
    };
    
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP Error ${res.status}`);
    if (!data.success) throw new Error('Login success flag is false');
    if (!data.data?.token) throw new Error('Login did not return a JWT token');
    
    // Save login token to overwrite registration token to ensure login works independently
    authToken = data.data.token;
  });

  // 4. Retrieve Profile
  await test('Retrieve User Profile Endpoint (/auth/profile) - Authenticated', async () => {
    if (!authToken) throw new Error('Skipping: User is not authenticated');
    
    const res = await fetch(`${BASE_URL}/auth/profile`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP Error ${res.status}`);
    if (!data.success) throw new Error('Get profile success flag is false');
    if (data.data.email !== testUserEmail.toLowerCase()) throw new Error('Returned email does not match registered email');
  });

  // 5. Profile Retrieval Unauthorized Check
  await test('Retrieve Profile Unauthorized Check - Expected to Fail without Token', async () => {
    const res = await fetch(`${BASE_URL}/auth/profile`);
    const data = await res.json().catch(() => ({}));
    if (res.ok || data.success) throw new Error('Request succeeded but was expected to fail');
  });

  // 6. Fetch All Products
  await test('Fetch All Products Endpoint (/products)', async () => {
    const res = await fetch(`${BASE_URL}/products`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP Error ${res.status}`);
    if (!data.success) throw new Error('Products success flag is false');
    if (!Array.isArray(data.data)) throw new Error('Returned product list is not an array');
    
    if (data.data.length > 0) {
      firstProductId = data.data[0]._id || data.data[0].id;
    } else {
      console.log(`     ${colors.yellow}⚠ Warning: No products found in database. Seed might be needed.${colors.reset}`);
    }
  });

  // 7. Seed Database Check/Fetch Specific Categories
  await test('Fetch Products Filtered by Category (Electronics)', async () => {
    const res = await fetch(`${BASE_URL}/products?category=electronics`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP Error ${res.status}`);
    if (!data.success) throw new Error('Category filter success flag is false');
    if (!Array.isArray(data.data)) throw new Error('Category filter returned non-array');
    
    // Validate that all returned items are in the electronics category
    const badCategory = data.data.find(p => p.category !== 'electronics');
    if (badCategory) throw new Error(`Found product with invalid category: ${badCategory.category}`);
  });

  // 8. Fetch Single Product Details
  await test('Fetch Single Product by ID Endpoint (/products/:id)', async () => {
    if (!firstProductId) throw new Error('Skipping: No product available to fetch');
    
    const res = await fetch(`${BASE_URL}/products/${firstProductId}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP Error ${res.status}`);
    if (!data.success) throw new Error('Single product success flag is false');
    if (!data.data) throw new Error('Product details are empty');
    if ((data.data._id || data.data.id) !== firstProductId) throw new Error('Product ID does not match requested ID');
  });

  // 9. Add Review to a Product
  await test('Add Review to Product Endpoint (/products/:id/reviews)', async () => {
    if (!firstProductId || !authToken) throw new Error('Skipping: No product or token available');
    
    const payload = {
      rating: 5,
      comment: 'Absolutely amazing product! Extremely fast shipping and top quality.'
    };
    
    const res = await fetch(`${BASE_URL}/products/${firstProductId}/reviews`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify(payload)
    });
    
    const data = await res.json();
    // Reviews are unique per user per product. If we run tests repeatedly, it might return 400 Bad Request
    // because "You have already reviewed this product" which is standard ecommerce business logic.
    if (!res.ok) {
      if (res.status === 400 && data.message?.includes('already reviewed')) {
        console.log(`     ${colors.yellow}⚠ Notice: Review already exists for this tester on this product. Handled correctly by server business logic.${colors.reset}`);
        return;
      }
      throw new Error(data.message || `HTTP Error ${res.status}`);
    }
    
    if (!data.success) throw new Error('Add review success flag is false');
  });

  // 10. Wishlist Toggle Check
  await test('Wishlist Toggle Endpoint (/auth/wishlist/:productId)', async () => {
    if (!firstProductId || !authToken) throw new Error('Skipping: No product or token available');
    
    const res = await fetch(`${BASE_URL}/auth/wishlist/${firstProductId}`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP Error ${res.status}`);
    if (!data.success) throw new Error('Wishlist toggle success flag is false');
    if (!Array.isArray(data.wishlist)) throw new Error('Wishlist response data is not an array of product IDs');
  });

  // Print Summary
  printHeader('ShopHub API - Test Summary');
  const percent = Math.round((passedCount / testsCount) * 100);
  console.log(`  ${colors.bright}Total Tests Executed:${colors.reset} ${testsCount}`);
  console.log(`  ${colors.bright}Passed Tests:${colors.reset} ${colors.green}${passedCount}${colors.reset}`);
  console.log(`  ${colors.bright}Failed Tests:${colors.reset} ${colors.red}${testsCount - passedCount}${colors.reset}`);
  console.log(`  ${colors.bright}Success Rate:${colors.reset} ${percent === 100 ? colors.green : colors.yellow}${percent}%${colors.reset}`);
  console.log(`${colors.bright}${colors.cyan}================================================================================${colors.reset}\n`);

  if (passedCount !== testsCount) {
    process.exit(1);
  }
}

runTests();
